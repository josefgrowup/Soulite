import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logoPath from "@assets/Inc_studio_(2)_1772031069616.png";

const navLinks = [
  { label: "Vorteile", href: "#vorteile" },
  { label: "Prozess", href: "#prozess" },
  { label: "Ergebnisse", href: "#ergebnisse" },
  { label: "Angebote", href: "#angebote" },
  { label: "FAQ", href: "#faq" },
];

export default function StickyHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/70 backdrop-blur-2xl border-b border-border/50 shadow-lg shadow-black/5"
          : "bg-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", damping: 20, stiffness: 80, delay: 0.3 }}
      data-testid="sticky-header"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 h-22 md:h-24 flex items-center justify-between gap-4">
        <motion.a
          href="/"
          className="flex items-center gap-2 shrink-0"
          data-testid="link-logo"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <img src={logoPath} alt="Soulite" className="h-20 md:h-24 w-auto drop-shadow-md" />
        </motion.a>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link, i) => (
            <motion.button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer rounded-full hover:bg-muted/50"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.05 }}
              whileHover={{ y: -1 }}
              data-testid={`nav-${link.label.toLowerCase()}`}
            >
              {link.label}
            </motion.button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
          >
            <Button
              onClick={() => scrollTo("#kontakt")}
              className="hidden sm:inline-flex rounded-full px-6 depth-shadow hover:scale-105 transition-transform duration-200"
              data-testid="button-header-cta"
            >
              Erstberatung sichern
            </Button>
          </motion.div>

          <Button
            size="icon"
            variant="ghost"
            className="lg:hidden rounded-full"
            onClick={() => setMobileOpen(!mobileOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="lg:hidden bg-background/90 backdrop-blur-2xl border-b border-border/50"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <nav className="max-w-[1200px] mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="px-4 py-3 text-left text-sm font-medium text-foreground rounded-xl cursor-pointer hover:bg-muted/50 transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  data-testid={`mobile-nav-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </motion.button>
              ))}
              <Button
                onClick={() => scrollTo("#kontakt")}
                className="mt-2 w-full rounded-xl"
                data-testid="button-mobile-cta"
              >
                Kostenlose Erstberatung sichern
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
