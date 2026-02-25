import logoPath from "@assets/Inc_studio_(2)_1772031069616.png";

export default function FooterSection() {
  return (
    <footer className="py-12 border-t border-border" data-testid="footer">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src={logoPath} alt="Soulite" className="h-8 w-auto" />
            <span className="text-sm text-muted-foreground">
              Performance-Partnerschaft für E-Commerce Brands
            </span>
          </div>

          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="/impressum" className="transition-colors" data-testid="link-impressum">
              Impressum
            </a>
            <a href="/datenschutz" className="transition-colors" data-testid="link-datenschutz">
              Datenschutz
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Soulite Consulting Solutions. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  );
}
