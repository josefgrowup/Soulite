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
            Soulite Consulting Solutions<br />
            Alexander Ogorodnikov & Denis Tielmann<br />
            [Adresse wird ergänzt]<br />
            [PLZ Ort]
          </p>
          <h3>Kontakt</h3>
          <p>
            E-Mail: info@soulite-consulting.de<br />
            Telefon: [wird ergänzt]
          </p>
          <h3>Umsatzsteuer-ID</h3>
          <p>
            Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG:<br />
            [wird ergänzt]
          </p>
          <h3>Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h3>
          <p>
            Alexander Ogorodnikov & Denis Tielmann<br />
            [Adresse wird ergänzt]
          </p>
          <h3>Haftungsausschluss</h3>
          <p>
            Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.
          </p>
        </div>
      </main>
    </div>
  );
}
