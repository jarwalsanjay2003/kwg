import { afterEach, describe, expect, it } from "vitest";
import { initializeMetaPixel, META_PIXEL_ID } from "@/lib/meta-pixel";

afterEach(() => {
  delete window.fbq;
  delete window._fbq;
  delete window.kwgPixelInitialized;
  document.querySelectorAll('script[src="https://connect.facebook.net/en_US/fbevents.js"]').forEach((script) => script.remove());
});

describe("Meta Pixel", () => {
  it("initializes the supplied pixel and records a page visit, not a Telegram subscription", () => {
    initializeMetaPixel();
    expect(META_PIXEL_ID).toBe("1139789688763061");
    expect(window.fbq?.queue).toEqual([
      ["init", "1139789688763061"],
      ["trackSingle", "1139789688763061", "PageView"],
    ]);
  });

  it("does not duplicate page visits when initialized again", () => {
    initializeMetaPixel();
    initializeMetaPixel();
    expect(window.fbq?.queue).toHaveLength(2);
    expect(document.querySelectorAll('script[src="https://connect.facebook.net/en_US/fbevents.js"]')).toHaveLength(1);
  });
});