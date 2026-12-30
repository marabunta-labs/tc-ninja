// PostHog (analítica de producto y errores). Solo arranca tras aceptar el banner de cookies
// (ver CookieConsent) y si NEXT_PUBLIC_POSTHOG_KEY está definida. Sin consentimiento no se carga nada.
import type { PostHog } from "posthog-js";

const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://eu.i.posthog.com";

let ph: PostHog | null = null;
let starting: Promise<void> | null = null;

export function startPostHog() {
  if (!KEY) return;
  if (ph) {
    ph.opt_in_capturing();
    return;
  }
  starting ??= import("posthog-js").then(({ default: posthog }) => {
    posthog.init(KEY, {
      api_host: HOST,
      capture_pageview: "history_change",
      capture_exceptions: true,
      autocapture: false,
      disable_session_recording: true,
      person_profiles: "identified_only",
      // Rejecting also deletes PostHog's cookie and stored data.
      opt_out_persistence_by_default: true,
    });
    // PostHog remembers an earlier rejection; we only get here with consent.
    if (posthog.has_opted_out_capturing()) posthog.opt_in_capturing();
    ph = posthog;
  });
}

export function stopPostHog() {
  ph?.opt_out_capturing();
}

export function track(event: string, props?: Record<string, unknown>) {
  ph?.capture(event, props);
}
