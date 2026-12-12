import { afterEach, describe, expect, it, vi } from "vitest";
import { initializeMetaPixel, META_PIXEL_ID, trackTelegramLinkClick } from "@/lib/meta-pixel";
import { canTrack } from "@/lib/consent";

vi.mock("@/lib/consent", () => ({ canTrack: vi.fn().mockResolvedValue(true), onConsentChange: vi.fn(), readChoice: vi.fn() }));

afterEach(() => {
  delete window.fbq;
  delete window._fbq;
  delete window.kwgPixelInitialized;
  vi.mocked(canTrack).mockReset();
  vi.mocked(canTrack).mockResolvedValue(true);
  document.querySelectorAll('script[src="https://connect.facebook.net/en_US/fbevents.js"]').forEach((script) => script.remove());
});

describe("Meta Pixel", () => {
  it("initializes only the replacement pixel without counting a landing page view", async () => {
    await initializeMetaPixel();
    expect(META_PIXEL_ID).toBe("4584758758453595");
    expect(window.fbq?.queue).toEqual([
      ["consent", "grant"],
      ["set", "autoConfig", false, "4584758758453595"],
      ["init", "4584758758453595", {}, { agent: "lovable" }],
    ]);
  });

  it("does not send page visits or duplicate initialization", async () => {
    await initializeMetaPixel();
    await initializeMetaPixel();
    expect(window.fbq?.queue?.filter((entry) => entry.includes("PageView"))).toHaveLength(0);
    expect(window.fbq?.queue?.filter((entry) => entry[0] === "init")).toHaveLength(1);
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

  it("sends one click to the new pixel without a PageView or Subscribe", async () => {
    expect(await trackTelegramLinkClick()).toBe(true);
    expect(window.fbq?.queue?.filter((entry) => String(entry[0]).startsWith("track"))).toEqual([
      ["trackSingleCustom", "4584758758453595", "TelegramLinkClick", {}, { eventID: expect.any(String) }],
    ]);
  });

  it("does not report clicks after refusal", async () => {
    vi.mocked(canTrack).mockResolvedValue(false);
    expect(await trackTelegramLinkClick()).toBe(false);
    expect(window.fbq).toBeUndefined();
  });

  it("does not send a click if permission is withdrawn during initialization", async () => {
    vi.mocked(canTrack).mockResolvedValueOnce(true).mockResolvedValueOnce(true).mockResolvedValueOnce(false);
    expect(await trackTelegramLinkClick()).toBe(false);
    expect(window.fbq?.queue?.some((entry) => entry.includes("TelegramLinkClick"))).toBe(false);
  });
});