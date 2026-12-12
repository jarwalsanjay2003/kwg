import { canTrack, onConsentChange, readChoice } from "@/lib/consent";

export const META_PIXEL_ID = "4584758758453595";

type PixelFunction = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: PixelFunction;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: PixelFunction;
    _fbq?: PixelFunction;
    kwgPixelInitialized?: boolean;
  }
}

// Browser page visits are not evidence that a visitor joined Telegram.
// Subscribe must not fire here or from an outbound channel button.
export async function initializeMetaPixel() {
  if (typeof window === "undefined") return;
  if (!(await canTrack("advertising"))) {
    window.fbq?.("consent", "revoke");
    return;
  }
  if (window.kwgPixelInitialized) {
    window.fbq?.("consent", "grant");
    return;
  }

  if (!window.fbq) {
    const pixel: PixelFunction = Object.assign(
      (...args: unknown[]) => {
        if (pixel.callMethod) pixel.callMethod.apply(pixel, args);
        else pixel.queue.push(args);
      },
      { queue: [] as unknown[][], loaded: true, version: "2.0" },
    ) as PixelFunction;
    pixel.push = pixel;
    window.fbq = pixel;
    window._fbq ??= pixel;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }

  window.fbq("consent", "grant");
  // Manual-only mode prevents Meta's remote button rules from reporting
  // a channel-link click as a subscription, and disables automatic matching.
  window.fbq("set", "autoConfig", false, META_PIXEL_ID);
  window.fbq("init", META_PIXEL_ID, {}, { agent: "lovable" });
  window.kwgPixelInitialized = true;
}

/** Measures an outbound click only, never Telegram membership. */
export async function trackTelegramLinkClick(): Promise<boolean> {
  if (typeof window === "undefined" || !(await canTrack("advertising"))) return false;
  await initializeMetaPixel();
  // Recheck after asynchronous initialization so withdrawal cannot send a click.
  if (!(await canTrack("advertising")) || !window.fbq) return false;
  window.fbq("trackSingleCustom", META_PIXEL_ID, "TelegramLinkClick", {}, { eventID: crypto.randomUUID() });
  return true;
}

export function watchMetaPixelConsent() {
  void initializeMetaPixel();
  return onConsentChange(() => {
    if (readChoice("advertising") === "denied") window.fbq?.("consent", "revoke");
    void initializeMetaPixel();
  });
}