import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy | KWG WITH SANJAY" },
      { name: "description", content: "Privacy and advertising choices for the KWG WITH SANJAY Telegram channel page." },
      { property: "og:title", content: "Privacy | KWG WITH SANJAY" },
      { property: "og:description", content: "How KWG WITH SANJAY handles visits, advertising cookies, and privacy choices." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <main className="mx-auto max-w-2xl space-y-6 px-6 py-12">
      <Link to="/" className="text-primary underline">Back to channel</Link>
      <h1 className="text-3xl font-bold text-primary">Privacy</h1>
      <section className="space-y-2"><h2 className="text-xl font-semibold">Visits and site operation</h2><p>{import.meta.env["VITE_GITHUB_PAGES"] === "true" ? "GitHub Pages hosts this page as a public static website. GitHub may collect technical information, including IP addresses, for security and site operation. Lovable hosting analytics is not installed on this GitHub Pages copy." : "Lovable hosts this page. Its visit analytics counts visits without identifying you. With permission where required, it also measures clicks. Hosting uses a necessary cookie to keep you on the same site version during your visit."}</p></section>
      <section className="space-y-2"><h2 className="text-xl font-semibold">Advertising</h2><p>Where advertising tracking is permitted, Meta Pixel reports clicks on buttons that open Telegram, along with page URLs, browser and device information, and advertising cookie identifiers. It does not send PageView events or count copying the invite as a click. Meta may use these for ad measurement, attribution, remarketing, and optimization. Advertising cookies may recognize a browser across visits. No email or phone matching is enabled.</p><p>In the EU/EEA, UK, Switzerland, Canada, or when location cannot be verified, Meta waits for advertising acceptance. Elsewhere ordinary advertising tracking is enabled unless you refuse. A browser Global Privacy Control signal blocks Meta tracking.</p></section>
      <section className="space-y-2"><h2 className="text-xl font-semibold">Telegram joins</h2><p>Opening Telegram or copying an invite does not prove membership. Verified Telegram join reporting is not active yet. Telegram handles your membership under its own privacy policy.</p></section>
      <section className="space-y-2"><h2 className="text-xl font-semibold">Your choices</h2><p>Use Cookie settings below to accept or refuse analytics and advertising separately. Refusing advertising stops further Meta sending. Choices are stored on this device with their date; acceptance lasts up to one year and refusal is remembered for 183 days. Withdrawal does not delete information already received by Meta.</p></section>
      <p className="text-sm text-muted-foreground"><a href="https://www.facebook.com/privacy/policy/" rel="noreferrer" target="_blank" className="underline">Meta privacy policy</a> · <a href="https://telegram.org/privacy" rel="noreferrer" target="_blank" className="underline">Telegram privacy policy</a></p>
    </main>
  );
}