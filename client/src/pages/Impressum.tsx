import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Impressum() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-[800px] mx-auto px-4 md:px-6 h-16 flex items-center">
          <a href="/">
            <Button size="icon" variant="ghost" data-testid="button-back-impressum">
              <ArrowLeft />
            </Button>
          </a>
          <h1 className="ml-3 font-semibold">Impressum</h1>
        </div>
      </header>
      <main className="max-w-[800px] mx-auto px-4 md:px-6 py-12">
        <div className="prose prose-sm max-w-none text-foreground">
          <h2>Impressum</h2>
          <h3>Angaben gemäß § 5 TMG</h3>
          <p>
            Soulite, Tielmann, Ogorodnikov GbR<br />
            Mecklenburger Weg 14<br />
            33102 Paderborn
          </p>
          <h3>Vertreten durch die Gesellschafter</h3>
          <p>
            Denis Tielmann und Alexander Ogorodnikov
          </p>
          <h3>Kontakt</h3>
          <p>
            Telefon: 017682363328<br />
            E-Mail: info@soulite.net
          </p>
          <h3>Steuernummer</h3>
          <p>
            Steuernummer: 339 5748 2694<br />
            Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz: DE367524868
          </p>
          <h3>Verbraucherstreitbeilegung / Universalschlichtungsstelle</h3>
          <p>
            Wir sind nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
          </p>
          <h3>Hinweis zur Online-Streitbeilegung (OS-Plattform)</h3>
          <p>
            Die EU-OS-Plattform wurde zum 20.07.2025 eingestellt. Ein entsprechender Link ist daher nicht mehr bereitzustellen.
          </p>
          <p className="text-muted-foreground text-xs mt-8">
            Stand: 26.02.2026
          </p>
        </div>
      </main>
    </div>
  );
}
