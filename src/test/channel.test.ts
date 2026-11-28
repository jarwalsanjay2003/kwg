import { describe, expect, it } from "vitest";
import { CHANNEL_URL, CHANNEL_APP_URL } from "@/lib/channel";

describe("Official Telegram invite", () => {
  it("uses the owner's invite for browser joining and copying", () => {
    expect(CHANNEL_URL).toBe("https://t.me/+YCTGAxeX7t8yNzg9");
  });
  it("opens the same private invite in the Telegram app", () => {
    expect(CHANNEL_APP_URL).toBe("tg://join?invite=YCTGAxeX7t8yNzg9");
  });
});