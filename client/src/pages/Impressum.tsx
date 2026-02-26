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
          <h3>Vertreten durch</h3>
          <p>
            Denis Tielmann und Alexander Ogorodnikov
          </p>
          <h3>Kontakt</h3>
          <p>
            Telefon: 0176 82363328<br />
            E-Mail: info@soulite.net
          </p>
          <h3>Steuernummer</h3>
          <p>
            Steuernummer: 339/5748/2694
          </p>
          <h3>Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h3>
          <p>
            Denis Tielmann und Alexander Ogorodnikov<br />
            Mecklenburger Weg 14<br />
            33102 Paderborn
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
