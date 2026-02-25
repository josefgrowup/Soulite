import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-sm" : "bg-transparent"
      }`}
      data-testid="sticky-header"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 h-16 md:h-18 flex items-center justify-between gap-4">
        <a href="/" className="flex items-center gap-2 shrink-0" data-testid="link-logo">
          <img src={logoPath} alt="Soulite" className="h-8 md:h-10 w-auto" />
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="px-3 py-2 text-sm font-medium text-muted-foreground transition-colors cursor-pointer rounded-md"
              data-testid={`nav-${link.label.toLowerCase()}`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            onClick={() => scrollTo("#kontakt")}
            className="hidden sm:inline-flex"
            data-testid="button-header-cta"
          >
            Erstberatung sichern
          </Button>

          <Button
            size="icon"
            variant="ghost"
            className="lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-background/95 backdrop-blur-xl border-b border-border">
          <nav className="max-w-[1200px] mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="px-4 py-3 text-left text-sm font-medium text-foreground rounded-md cursor-pointer"
                data-testid={`mobile-nav-${link.label.toLowerCase()}`}
              >
                {link.label}
              </button>
            ))}
            <Button
              onClick={() => scrollTo("#kontakt")}
              className="mt-2 w-full"
              data-testid="button-mobile-cta"
            >
              Kostenlose Erstberatung sichern
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
