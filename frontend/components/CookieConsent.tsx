"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Script from "next/script";
import { startPostHog, stopPostHog } from "../lib/posthog";

// GA4 and PostHog only load after the visitor accepts. Without NEXT_PUBLIC_GA_ID nothing renders.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const STORAGE_KEY = "ga-consent";

type Choice = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    openCookieSettings?: () => void;
  }
}

const TEXT = {
  es: {
    label: "Aviso de cookies",
    message:
      "Usamos Google Analytics y PostHog para entender cómo se usa esta web y mejorarla. Solo se activa si lo aceptas.",
    more: "Más información",
    accept: "Aceptar",
    reject: "Rechazar",
  },
  en: {
    label: "Cookie notice",
    message:
      "We use Google Analytics and PostHog to understand how this site is used and improve it. It only runs if you accept.",
    more: "Learn more",
    accept: "Accept",
    reject: "Reject",
  },
} as const;

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function readChoice(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

function writeChoice(choice: Choice) {
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Storage blocked: the choice only lasts for this page view.
  }
  listeners.forEach((listener) => listener());
}

function clearAnalyticsCookies(id: string) {
  (window as unknown as Record<string, unknown>)[`ga-disable-${id}`] = true;
  window.gtag?.("consent", "update", { analytics_storage: "denied" });
  document.cookie
    .split(";")
    .map((cookie) => cookie.split("=")[0].trim())
    .filter((name) => name === "_ga" || name.startsWith("_ga_"))
    .forEach((name) => {
      document.cookie = `${name}=; Max-Age=0; path=/`;
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${window.location.hostname}`;
    });
}

const barStyle: React.CSSProperties = {
  position: "fixed",
  left: 12,
  right: 12,
  bottom: 12,
  zIndex: 2147483000,
  maxWidth: 720,
  margin: "0 auto",
  padding: "14px 16px",
  borderRadius: 12,
  background: "rgba(17, 17, 20, 0.97)",
  color: "#f4f4f5",
  boxShadow: "0 8px 30px rgba(0, 0, 0, 0.45)",
  font: "14px/1.45 system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: 12,
};

// Same style for both buttons so rejecting is as easy as accepting.
const buttonStyle: React.CSSProperties = {
  padding: "8px 18px",
  borderRadius: 8,
  border: "1px solid #a1a1aa",
  background: "transparent",
  color: "inherit",
  font: "inherit",
  fontWeight: 600,
  cursor: "pointer",
};

export default function CookieConsent({
  privacyHref = "/privacy",
  lang,
}: {
  privacyHref?: string;
  lang?: "es" | "en";
}) {
  const choice = useSyncExternalStore(subscribe, readChoice, () => "ssr");
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    window.openCookieSettings = () => setReopened(true);
    return () => {
      delete window.openCookieSettings;
    };
  }, []);

  useEffect(() => {
    if (GA_ID && choice === "denied") clearAnalyticsCookies(GA_ID);
  }, [choice]);

  useEffect(() => {
    if (choice === "granted") startPostHog();
    else if (choice === "denied") stopPostHog();
  }, [choice]);

  if (!GA_ID || choice === "ssr") return null;

  const language =
    lang ?? (document.documentElement.lang.toLowerCase().startsWith("es") ? "es" : "en");
  const t = TEXT[language];
  const showBanner = choice === "" || reopened;

  const decide = (value: Choice) => {
    writeChoice(value);
    setReopened(false);
  };

  return (
    <>
      {choice === "granted" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}
      {showBanner && (
        <div role="dialog" aria-label={t.label} aria-live="polite" style={barStyle}>
          <p style={{ margin: 0, flex: "1 1 260px" }}>
            {t.message}{" "}
            <a href={privacyHref} style={{ color: "inherit", textDecoration: "underline" }}>
              {t.more}
            </a>
          </p>
          <div style={{ display: "flex", gap: 8 }}>
            <button type="button" style={buttonStyle} onClick={() => decide("denied")}>
              {t.reject}
            </button>
            <button type="button" style={buttonStyle} onClick={() => decide("granted")}>
              {t.accept}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
