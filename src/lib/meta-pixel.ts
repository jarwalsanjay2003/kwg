export const META_PIXEL_ID = "1139789688763061";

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
export function initializeMetaPixel() {
  if (typeof window === "undefined" || window.kwgPixelInitialized) return;

  if (!window.fbq) {
    const pixel: PixelFunction = Object.assign(
      (...args: unknown[]) => {
        if (pixel.callMethod) pixel.callMethod(...args);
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

  window.fbq("init", META_PIXEL_ID);
  window.fbq("trackSingle", META_PIXEL_ID, "PageView");
  window.kwgPixelInitialized = true;
}