import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowDown, Check, Copy, Globe, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CHANNEL_URL, CHANNEL_APP_URL } from "@/lib/channel";
import { TelegramLogo } from "@/components/telegram-logo";
import emblemAsset from "@/assets/kwg-emblem.jpg.asset.json";
import { trackTelegramLinkClick, watchMetaPixelConsent } from "@/lib/meta-pixel";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KWG WITH SANJAY | Telegram Channel" },
      { name: "description", content: "Join the KWG WITH SANJAY community on Telegram." },
      { property: "og:title", content: "KWG WITH SANJAY | Telegram Channel" },
      { property: "og:description", content: "Join the KWG WITH SANJAY community on Telegram." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [notice, setNotice] = useState("");
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    return watchMetaPixelConsent();
  }, []);

  async function openChannel(inApp: boolean) {
    try {
      if (await trackTelegramLinkClick()) {
        // Give the browser a brief opportunity to dispatch before leaving.
        await new Promise((resolve) => window.setTimeout(resolve, 150));
      }
    } finally {
      window.location.assign(inApp ? CHANNEL_APP_URL : CHANNEL_URL);
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(CHANNEL_URL);
      setCopied(true);
      setNotice("Link copy ho gaya!");
    } catch {
      setNotice(CHANNEL_URL);
    }
  }

  return (
    <main className="channel-page">
      <div className="channel-content">
        <span className="coin coin-top" aria-hidden="true">₹</span>
        <span className="coin coin-corner" aria-hidden="true">₹</span>

        <div className="brand-scene">
          <img className="brand-photo" src={import.meta.env["VITE_GITHUB_PAGES"] === "true" ? `${import.meta.env.BASE_URL}kwg-emblem.jpg` : emblemAsset.url} alt="KWG with Sanjay Bhai channel emblem" />
          <span className="coin coin-emblem" aria-hidden="true">₹</span>
        </div>

        <header className="channel-header">
          <h1>KWG WITH SANJAY<span className="coin coin-title" aria-hidden="true">₹</span></h1>
          <p className="subscriber-count"><span className="online-dot" />CHANNEL MEMBER 12.5K</p>
        </header>

        <section className="join-section" aria-label="Join KWG WITH SANJAY">
          <Button variant="channel" onClick={() => openChannel(true)}><Send aria-hidden="true" />JOIN CHANNEL</Button>
          <p className="join-caption">Join us on <span>Telegram</span></p>
          <div className="join-arrow" aria-hidden="true"><ArrowDown /><ArrowDown /><ArrowDown /></div>
        </section>

        <section className="channel-help" aria-labelledby="help-title">
          <span className="coin coin-help" aria-hidden="true">₹</span>
          <h2 id="help-title">Telegram nahi khula?</h2>
          <p className="help-subtitle">👇 YHA SE JOIN KRO 👇</p>
          <div className="channel-options">
            <Button variant="channelOption" onClick={() => openChannel(true)}><TelegramLogo className="telegram-logo" />Telegram app me kholo</Button>
            <Button variant="channelOption" onClick={() => openChannel(false)}><Globe aria-hidden="true" />Chrome browser me kholo</Button>
            <Button variant="channelOption" onClick={copyLink}>{copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}{copied ? "Link copy ho gaya" : "Link copy karo"}</Button>
          </div>
          <p className="channel-notice" role="status" aria-live="polite">{notice}</p>
        </section>
      </div>
    </main>
  );
}
