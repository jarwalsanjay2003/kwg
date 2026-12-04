import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { onConsentChange, readChoice, saveChoices } from "@/lib/consent";

export function CookieConsent() {
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const [gpc, setGpc] = useState(false);
  useEffect(() => {
    const update = () => {
      setGpc((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
      setAnalytics(readChoice("analytics") === "granted");
      setAdvertising(readChoice("advertising") === "granted");
    };
    update();
    const stop = onConsentChange(update);
    return stop;
  }, []);

  function save(analyticsAllowed: boolean, advertisingAllowed: boolean) {
    saveChoices({ analytics: analyticsAllowed ? "granted" : "denied", advertising: advertisingAllowed ? "granted" : "denied" });
    setSettings(false);
  }

  return <footer className="mx-auto max-w-lg px-5 py-5">
    <div className="flex justify-center gap-4 text-sm text-muted-foreground">
      <Button variant="link" className="text-muted-foreground" onClick={() => setSettings((current) => !current)}>Cookie settings</Button>
      <Link to="/privacy" className="self-center underline">Privacy</Link>
    </div>
    {settings && <section aria-label="Privacy choices" className="space-y-4 py-4">
      <h2 className="text-xl font-semibold">Privacy choices</h2>
      <p className="text-sm leading-relaxed text-muted-foreground">We count visits without identifying you. If you accept, we also measure clicks. Advertising cookies measure ad results and help show relevant ads. This helps us improve the site and measure our advertising. <Link to="/privacy" className="text-primary underline">Privacy policy</Link></p>
      <div className="space-y-4 border-y border-border py-4">
        <p className="flex justify-between text-sm"><span>Necessary</span><span className="text-muted-foreground">Always on</span></p>
        <label className="flex items-center justify-between gap-3 text-sm">Analytics, provided by Lovable<Switch aria-label="Analytics permission" checked={analytics} onCheckedChange={setAnalytics} disabled={gpc} /></label>
        <label className="flex items-center justify-between gap-3 text-sm">Advertising, provided by Meta<Switch aria-label="Advertising permission" checked={advertising} onCheckedChange={setAdvertising} disabled={gpc} /></label>
        {gpc && <p className="text-sm text-muted-foreground">Your browser's privacy signal blocks tracking.</p>}
        <Button className="w-full" onClick={() => save(analytics, advertising)}>Save choices</Button>
      </div>
      <div className="grid grid-cols-2 gap-3"><Button onClick={() => save(false, false)}>Reject all</Button><Button onClick={() => save(true, true)}>Accept all</Button></div>
    </section>}
  </footer>;
}