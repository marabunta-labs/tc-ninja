"use client";

// Reopens the cookie banner. Renders nothing when Google Analytics is not configured.
export default function CookieSettingsButton({
  children = "Gestionar cookies",
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  if (!process.env.NEXT_PUBLIC_GA_ID) return null;
  return (
    <button type="button" className={className} onClick={() => window.openCookieSettings?.()}>
      {children}
    </button>
  );
}
