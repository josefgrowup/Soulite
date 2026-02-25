import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Cookie } from "lucide-react";
import { initAnalytics, revokeAnalytics } from "@/lib/analytics";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [analyticsConsent, setAnalyticsConsent] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("scs_cookie_consent");
    if (!consent) {
      setTimeout(() => setVisible(true), 1500);
    } else {
      const parsed = JSON.parse(consent);
      if (parsed.analytics) initAnalytics(true);
    }
  }, []);

  const saveConsent = (analytics: boolean, marketing: boolean) => {
    const consent = { analytics, marketing, version: "1.0", timestamp: Date.now() };
    localStorage.setItem("scs_cookie_consent", JSON.stringify(consent));
    if (analytics) initAnalytics(true);
    else revokeAnalytics();
    fetch("/api/analytics/consent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId: sessionStorage.getItem("scs_session_id") || "unknown", analytics: analytics ? 1 : 0, marketing: marketing ? 1 : 0 }),
    }).catch(() => {});
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          data-testid="cookie-consent-banner"
        >
          <div className="max-w-2xl mx-auto bg-card border border-card-border rounded-2xl shadow-2xl p-6">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Cookie className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">Cookie-Einstellungen</h3>
                <p className="text-sm text-muted-foreground">
                  Wir verwenden Cookies, um unsere Website zu verbessern. Notwendige Cookies sind für den Betrieb erforderlich.
                </p>
              </div>
            </div>

            <AnimatePresence>
              {showDetails && (
                <motion.div
                  className="space-y-3 mb-4"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-muted/50">
                    <div>
                      <p className="text-sm font-medium">Notwendig</p>
                      <p className="text-xs text-muted-foreground">Für den Betrieb der Website erforderlich</p>
                    </div>
                    <Switch checked disabled />
                  </div>
                  <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-muted/50">
                    <div>
                      <p className="text-sm font-medium">Analytics</p>
                      <p className="text-xs text-muted-foreground">Hilft uns, die Website-Nutzung zu verstehen</p>
                    </div>
                    <Switch checked={analyticsConsent} onCheckedChange={setAnalyticsConsent} data-testid="switch-analytics" />
                  </div>
                  <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-muted/50">
                    <div>
                      <p className="text-sm font-medium">Marketing</p>
                      <p className="text-xs text-muted-foreground">Für personalisierte Werbung (z.B. Meta Pixel)</p>
                    </div>
                    <Switch checked={marketingConsent} onCheckedChange={setMarketingConsent} data-testid="switch-marketing" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-2">
              <Button className="rounded-xl" onClick={() => saveConsent(true, true)} data-testid="button-accept-all">
                Alle akzeptieren
              </Button>
              {showDetails ? (
                <Button className="rounded-xl" variant="secondary" onClick={() => saveConsent(analyticsConsent, marketingConsent)} data-testid="button-save-selection">
                  Auswahl speichern
                </Button>
              ) : (
                <Button className="rounded-xl" variant="secondary" onClick={() => setShowDetails(true)} data-testid="button-customize">
                  Anpassen
                </Button>
              )}
              <Button className="rounded-xl" variant="outline" onClick={() => saveConsent(false, false)} data-testid="button-reject-all">
                Nur notwendige
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
