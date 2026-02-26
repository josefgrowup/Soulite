import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LogIn, X, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { reopenCookieSettings } from "@/components/CookieConsent";
import logoPath from "@assets/Inc_studio_(2)_1772031069616.png";

export default function FooterSection() {
  const [showLogin, setShowLogin] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const clickCount = useRef(0);
  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { toast } = useToast();

  const handleLogoClick = () => {
    clickCount.current += 1;
    if (clickTimer.current) clearTimeout(clickTimer.current);
    if (clickCount.current >= 3) {
      clickCount.current = 0;
      setShowLogin(true);
    } else {
      clickTimer.current = setTimeout(() => {
        clickCount.current = 0;
      }, 600);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) return;

    setIsLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username, password }),
      });

      if (res.ok) {
        setShowLogin(false);
        setUsername("");
        setPassword("");
        window.location.href = "/admin";
      } else {
        toast({
          title: "Login fehlgeschlagen",
          description: "Benutzername oder Passwort ist falsch.",
          variant: "destructive",
        });
      }
    } catch {
      toast({
        title: "Fehler",
        description: "Verbindung zum Server fehlgeschlagen.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <footer className="py-14 border-t border-border" data-testid="footer">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img
                src={logoPath}
                alt="Soulite"
                className="h-20 md:h-24 w-auto cursor-pointer select-none"
                onClick={handleLogoClick}
                draggable={false}
                data-testid="footer-logo"
              />
              <span className="text-sm text-muted-foreground">
                Performance-Partnerschaft für E-Commerce Brands
              </span>
            </div>

            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="/impressum" className="hover:text-foreground transition-colors" data-testid="link-impressum">
                Impressum
              </a>
              <a href="/datenschutz" className="hover:text-foreground transition-colors" data-testid="link-datenschutz">
                Datenschutz
              </a>
              <button
                onClick={reopenCookieSettings}
                className="hover:text-foreground transition-colors"
                data-testid="button-cookie-settings"
              >
                Cookie-Einstellungen
              </button>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border text-center">
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} Soulite Consulting Solutions. Alle Rechte vorbehalten.
            </p>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {showLogin && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowLogin(false);
            }}
          >
            <motion.div
              className="relative bg-card border border-card-border rounded-2xl shadow-2xl p-8 w-full max-w-sm mx-4"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              <button
                onClick={() => setShowLogin(false)}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
                data-testid="button-close-login"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="text-center mb-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <LogIn className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-1">Admin Login</h3>
                <p className="text-sm text-muted-foreground">
                  Melde dich an, um auf das Dashboard zuzugreifen.
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="admin-username">Benutzername</Label>
                  <Input
                    id="admin-username"
                    type="text"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Benutzername eingeben"
                    disabled={isLoading}
                    data-testid="input-admin-username"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admin-password">Passwort</Label>
                  <Input
                    id="admin-password"
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Passwort eingeben"
                    disabled={isLoading}
                    data-testid="input-admin-password"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  disabled={isLoading || !username || !password}
                  data-testid="button-admin-login"
                >
                  {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <LogIn className="mr-2 h-4 w-4" />
                  )}
                  Anmelden
                </Button>
              </form>

              <p className="text-xs text-muted-foreground text-center mt-4">
                Nur für autorisierte Administratoren.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
