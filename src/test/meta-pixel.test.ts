import { afterEach, describe, expect, it, vi } from "vitest";
import { initializeMetaPixel, META_PIXEL_ID } from "@/lib/meta-pixel";
import { canTrack } from "@/lib/consent";

vi.mock("@/lib/consent", () => ({ canTrack: vi.fn().mockResolvedValue(true), onConsentChange: vi.fn(), readChoice: vi.fn() }));

afterEach(() => {
  delete window.fbq;
  delete window._fbq;
  delete window.kwgPixelInitialized;
  vi.mocked(canTrack).mockResolvedValue(true);
  document.querySelectorAll('script[src="https://connect.facebook.net/en_US/fbevents.js"]').forEach((script) => script.remove());
});

describe("Meta Pixel", () => {
  it("initializes the supplied pixel and records a permitted page visit, not a Telegram subscription", async () => {
    await initializeMetaPixel();
    expect(META_PIXEL_ID).toBe("1139789688763061");
    expect(window.fbq?.queue).toEqual([
      ["consent", "grant"],
      ["set", "autoConfig", false, "1139789688763061"],
      ["init", "1139789688763061", {}, { agent: "lovable" }],
      ["trackSingle", "1139789688763061", "PageView"],
    ]);
  });

  it("does not duplicate page visits when initialized again", async () => {
    await initializeMetaPixel();
    await initializeMetaPixel();
    expect(window.fbq?.queue?.filter((entry) => entry.includes("PageView"))).toHaveLength(1);
    expect(document.querySelectorAll('script[src="https://connect.facebook.net/en_US/fbevents.js"]')).toHaveLength(1);
  });

  it("does not load Meta when advertising permission is denied", async () => {
    vi.mocked(canTrack).mockResolvedValue(false);
    await initializeMetaPixel();
    expect(window.fbq).toBeUndefined();
    expect(document.querySelector('script[src="https://connect.facebook.net/en_US/fbevents.js"]')).toBeNull();
  });

  it("revokes Meta sending when advertising permission is withdrawn", async () => {
    await initializeMetaPixel();
    vi.mocked(canTrack).mockResolvedValue(false);
    await initializeMetaPixel();
    expect(window.fbq?.queue?.at(-1)).toEqual(["consent", "revoke"]);
  });
});