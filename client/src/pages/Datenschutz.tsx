import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Datenschutz() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-[800px] mx-auto px-4 md:px-6 h-16 flex items-center">
          <a href="/">
            <Button size="icon" variant="ghost" data-testid="button-back-datenschutz">
              <ArrowLeft />
            </Button>
          </a>
          <h1 className="ml-3 font-semibold">Datenschutzerklärung</h1>
        </div>
      </header>
      <main className="max-w-[800px] mx-auto px-4 md:px-6 py-12">
        <div className="prose prose-sm max-w-none text-foreground">
          <h2>Datenschutzerklärung</h2>

          <h3>1. Verantwortlicher</h3>
          <p>
            Soulite Consulting Solutions<br />
            Alexander Ogorodnikov & Denis Tielmann<br />
            E-Mail: info@soulite-consulting.de
          </p>

          <h3>2. Erhebung und Speicherung personenbezogener Daten</h3>
          <p>
            Beim Besuch unserer Website werden automatisch Informationen durch den Server gespeichert (Server-Log-Files).
            Diese Daten sind für uns nicht bestimmten Personen zuordenbar. Diese Daten werden nicht mit anderen Datenquellen zusammengeführt.
          </p>

          <h3>3. Kontaktformular</h3>
          <p>
            Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Formular
            inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage bei uns gespeichert.
            Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
          </p>

          <h3>4. Analytics</h3>
          <p>
            Wir nutzen auf unserer Website ein eigenes Analytics-System, das nur mit Ihrer ausdrücklichen Einwilligung
            aktiviert wird. Dabei werden anonymisierte Daten über Ihr Nutzungsverhalten erhoben (z.B. besuchte Seiten,
            Verweildauer, Gerätetyp). Eine Zuordnung zu einzelnen Personen ist nicht möglich.
          </p>

          <h3>5. Cookies</h3>
          <p>
            Unsere Website verwendet Cookies. Diese werden erst gesetzt, nachdem Sie im Cookie-Banner Ihre
            Einwilligung erteilt haben. Sie können Ihre Einwilligung jederzeit widerrufen. Notwendige Cookies
            für den Betrieb der Website werden ohne Einwilligung gesetzt.
          </p>

          <h3>6. Meta Pixel</h3>
          <p>
            Mit Ihrer Einwilligung in der Kategorie "Marketing" wird das Meta Pixel (Facebook Pixel) geladen.
            Dieses ermöglicht die Analyse der Nutzung unserer Website für Werbezwecke. Bei Widerruf der Einwilligung
            wird das Pixel vollständig entfernt.
          </p>

          <h3>7. Ihre Rechte</h3>
          <p>
            Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
            Datenübertragbarkeit und Widerspruch. Kontaktieren Sie uns hierfür unter den oben genannten Kontaktdaten.
          </p>

          <h3>8. SSL-Verschlüsselung</h3>
          <p>
            Unsere Website nutzt aus Sicherheitsgründen eine SSL-Verschlüsselung. Eine verschlüsselte Verbindung
            erkennen Sie an "https://" in der Adressleiste Ihres Browsers.
          </p>
        </div>
      </main>
    </div>
  );
}
