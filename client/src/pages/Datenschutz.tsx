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
          <p className="text-muted-foreground text-xs">Stand: 26.02.2026</p>

          <h3>1. Verantwortlicher</h3>
          <p>
            Soulite, Tielmann, Ogorodnikov GbR<br />
            Mecklenburger Weg 14<br />
            33102 Paderborn<br />
            Telefon: 017682363328<br />
            E-Mail: info@soulite.net<br />
            Vertreten durch die Gesellschafter: Denis Tielmann und Alexander Ogorodnikov
          </p>

          <h3>2. Übersicht der Verarbeitungen</h3>
          <p>
            Die nachfolgende Übersicht fasst die Arten der verarbeiteten Daten und die Zwecke ihrer Verarbeitung zusammen
            und verweist auf die betroffenen Personen.
          </p>
          <p><strong>Arten der verarbeiteten Daten:</strong></p>
          <ul>
            <li>Bestandsdaten (z.B. Namen, Adressen)</li>
            <li>Kontaktdaten (z.B. E-Mail, Telefonnummern)</li>
            <li>Inhaltsdaten (z.B. Eingaben in Formularen)</li>
            <li>Nutzungsdaten (z.B. besuchte Seiten, Verweildauer, Klickverhalten)</li>
            <li>Meta-/Kommunikationsdaten (z.B. Geräte-Informationen, IP-Adressen – nur anonymisiert)</li>
          </ul>
          <p><strong>Kategorien betroffener Personen:</strong></p>
          <ul>
            <li>Besucher und Nutzer der Website</li>
            <li>Interessenten und Geschäftspartner</li>
          </ul>

          <h3>3. Maßgebliche Rechtsgrundlagen</h3>
          <p>
            Im Folgenden erhalten Sie eine Übersicht der Rechtsgrundlagen der DSGVO, auf deren Basis wir
            personenbezogene Daten verarbeiten:
          </p>
          <ul>
            <li><strong>Einwilligung (Art. 6 Abs. 1 lit. a DSGVO)</strong> – Die betroffene Person hat ihre Einwilligung
              in die Verarbeitung der sie betreffenden personenbezogenen Daten für einen oder mehrere bestimmte Zwecke gegeben.
              Dies betrifft insbesondere das Setzen von Analytics- und Marketing-Cookies.</li>
            <li><strong>Vertragserfüllung und vorvertragliche Anfragen (Art. 6 Abs. 1 lit. b DSGVO)</strong> – Die Verarbeitung
              ist für die Erfüllung eines Vertrags oder zur Durchführung vorvertraglicher Maßnahmen erforderlich.
              Dies betrifft die Bearbeitung von Kontaktanfragen.</li>
            <li><strong>Berechtigte Interessen (Art. 6 Abs. 1 lit. f DSGVO)</strong> – Die Verarbeitung ist zur Wahrung
              der berechtigten Interessen des Verantwortlichen erforderlich, sofern nicht die Interessen oder Grundrechte
              der betroffenen Person überwiegen. Dies betrifft den technisch notwendigen Betrieb der Website.</li>
          </ul>

          <h3>4. Sicherheitsmaßnahmen</h3>
          <p>
            Wir treffen nach Maßgabe der gesetzlichen Vorgaben unter Berücksichtigung des Stands der Technik,
            der Implementierungskosten und der Art, des Umfangs, der Umstände und der Zwecke der Verarbeitung
            sowie der unterschiedlichen Eintrittswahrscheinlichkeiten und des Ausmaßes der Bedrohung der Rechte
            und Freiheiten natürlicher Personen geeignete technische und organisatorische Maßnahmen, um ein dem
            Risiko angemessenes Schutzniveau zu gewährleisten.
          </p>
          <p>
            Zu den Maßnahmen gehören insbesondere die Sicherung der Vertraulichkeit, Integrität und Verfügbarkeit
            von Daten durch Kontrolle des physischen und elektronischen Zugangs zu den Daten als auch des sie
            betreffenden Zugriffs, der Eingabe, der Weitergabe, der Sicherung der Verfügbarkeit und ihrer Trennung.
            Die gesamte Kommunikation zwischen Ihrem Browser und unserem Server erfolgt SSL/TLS-verschlüsselt (HTTPS).
          </p>

          <h3>5. Bereitstellung des Onlineangebotes und Webhosting</h3>
          <p>
            Wir verarbeiten die Daten der Nutzer, um ihnen unsere Online-Dienste zur Verfügung stellen zu können.
            Zu diesem Zweck verarbeiten wir die IP-Adresse des Nutzers, die notwendig ist, um die Inhalte und
            Funktionen unserer Online-Dienste an den Browser bzw. das Endgerät der Nutzer zu übermitteln.
          </p>
          <p>
            <strong>Verarbeitete Datenarten:</strong> Nutzungsdaten, Meta-/Kommunikationsdaten.<br />
            <strong>Betroffene Personen:</strong> Nutzer der Website.<br />
            <strong>Rechtsgrundlage:</strong> Berechtigte Interessen (Art. 6 Abs. 1 lit. f DSGVO).<br />
            <strong>Speicherdauer:</strong> Server-Logfiles werden nach maximal 30 Tagen gelöscht.
          </p>

          <h3>6. Kontaktformular und Kontaktaufnahme</h3>
          <p>
            Bei der Kontaktaufnahme mit uns über das Kontaktformular werden die Angaben des Nutzers zur Bearbeitung
            der Kontaktanfrage und deren Abwicklung gemäß Art. 6 Abs. 1 lit. b DSGVO verarbeitet.
          </p>
          <p><strong>Verarbeitete Daten:</strong></p>
          <ul>
            <li>Name (Pflichtfeld)</li>
            <li>E-Mail-Adresse (Pflichtfeld)</li>
            <li>Telefonnummer (Pflichtfeld)</li>
            <li>Unternehmen (optional)</li>
            <li>Website (optional)</li>
            <li>Geplante Nutzung (optional)</li>
            <li>Nachricht (optional)</li>
          </ul>
          <p>
            <strong>Zweck der Verarbeitung:</strong> Bearbeitung und Beantwortung Ihrer Anfrage, Anbahnung
            einer Geschäftsbeziehung.<br />
            <strong>Rechtsgrundlage:</strong> Vertragserfüllung/vorvertragliche Maßnahmen (Art. 6 Abs. 1 lit. b DSGVO),
            Einwilligung (Art. 6 Abs. 1 lit. a DSGVO) durch aktives Absenden des Formulars mit Bestätigung der
            Datenschutzerklärung.<br />
            <strong>Speicherdauer:</strong> Die Daten werden gelöscht, sobald sie für die Erreichung des Zweckes
            ihrer Erhebung nicht mehr erforderlich sind. Für personenbezogene Daten aus der Eingabemaske des
            Kontaktformulars ist dies dann der Fall, wenn die jeweilige Konversation mit dem Nutzer beendet ist
            und keine gesetzlichen Aufbewahrungspflichten bestehen.<br />
            <strong>E-Mail-Bestätigung:</strong> Nach Absenden des Kontaktformulars erhalten Sie eine automatische
            Bestätigungs-E-Mail an die angegebene E-Mail-Adresse. Der Versand erfolgt über unseren E-Mail-Server
            (IONOS, smtp.ionos.de). Die E-Mail enthält eine Zusammenfassung Ihrer eingegebenen Daten.
          </p>

          <h3>7. Cookies und Einwilligungsmanagement</h3>
          <p>
            Wir setzen Cookies und vergleichbare Technologien ein, um unsere Website bereitzustellen und zu verbessern.
            Cookies sind kleine Textdateien, die auf Ihrem Endgerät gespeichert werden.
          </p>
          <h4>7.1 Notwendige Cookies</h4>
          <p>
            Technisch notwendige Cookies werden ohne Ihre Einwilligung gesetzt, da sie für den ordnungsgemäßen
            Betrieb der Website unerlässlich sind. Hierzu gehört der Session-Cookie für die Verwaltung
            Ihrer Sitzung (z.B. für den Admin-Bereich).
          </p>
          <ul>
            <li><strong>Name:</strong> connect.sid</li>
            <li><strong>Zweck:</strong> Session-Verwaltung</li>
            <li><strong>Speicherdauer:</strong> 7 Tage</li>
            <li><strong>Rechtsgrundlage:</strong> Berechtigte Interessen (Art. 6 Abs. 1 lit. f DSGVO)</li>
          </ul>
          <h4>7.2 Analytics-Cookies</h4>
          <p>
            Analytics-Cookies werden <strong>ausschließlich nach Ihrer ausdrücklichen Einwilligung</strong> über
            unser Cookie-Banner gesetzt. Ohne Ihre Einwilligung findet keinerlei Tracking statt.
          </p>
          <p>
            Wir verwenden ein <strong>eigenes, selbst gehostetes Analytics-System</strong>. Es werden keine Daten
            an Drittanbieter übermittelt. Die erhobenen Daten werden anonymisiert und sind keiner einzelnen Person
            zuordenbar. Es werden keine IP-Adressen gespeichert.
          </p>
          <p><strong>Folgende Daten werden bei Einwilligung erhoben:</strong></p>
          <ul>
            <li>Besuchte Seiten und Verweildauer</li>
            <li>Scroll-Tiefe (prozentual)</li>
            <li>Gerätekategorie (Desktop/Tablet/Mobil) und Browser-Typ</li>
            <li>Viewport-Größe</li>
            <li>Referrer-URL (woher Sie kamen)</li>
            <li>Klickverhalten (anonymisiert)</li>
            <li>Formular-Interaktionen (Start, Abschluss – ohne Inhalte)</li>
          </ul>
          <p>
            <strong>Rechtsgrundlage:</strong> Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG).<br />
            <strong>Speicherdauer:</strong> Die Analytics-Daten werden serverseitig maximal 90 Tage aufbewahrt.<br />
            <strong>Widerruf:</strong> Sie können Ihre Einwilligung jederzeit widerrufen, indem Sie die
            Cookie-Einstellungen über den Link in der Fußzeile unserer Website erneut aufrufen und Ihre
            Auswahl ändern. Die Rechtmäßigkeit der bis zum Widerruf erfolgten Verarbeitung bleibt unberührt.
          </p>
          <h4>7.3 Marketing-Cookies</h4>
          <p>
            Marketing-Cookies werden <strong>ausschließlich nach Ihrer ausdrücklichen Einwilligung</strong> gesetzt.
            Mit Ihrer Zustimmung in der Kategorie „Marketing" kann das Meta Pixel (Facebook Pixel) geladen werden.
            Dieses ermöglicht die Analyse der Nutzung unserer Website für Werbezwecke und die Erstellung von
            Zielgruppen für personalisierte Werbung auf Meta-Plattformen (Facebook, Instagram).
          </p>
          <p>
            <strong>Anbieter:</strong> Meta Platforms Ireland Limited, 4 Grand Canal Square, Dublin 2, Irland.<br />
            <strong>Rechtsgrundlage:</strong> Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG).<br />
            <strong>Datenschutzhinweise von Meta:</strong>{" "}
            <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer" className="text-primary">
              https://www.facebook.com/privacy/policy/
            </a><br />
            <strong>Widerruf:</strong> Durch Änderung der Cookie-Einstellungen wird das Meta Pixel vollständig
            entfernt und kein weiteres Tracking durch Meta durchgeführt.
          </p>

          <h3>8. Ihre Rechte als betroffene Person</h3>
          <p>
            Ihnen stehen als betroffene Person nach der DSGVO verschiedene Rechte zu, die sich insbesondere aus
            Art. 15 bis 21 DSGVO ergeben:
          </p>
          <ul>
            <li><strong>Auskunftsrecht (Art. 15 DSGVO):</strong> Sie haben das Recht, eine Bestätigung darüber zu
              verlangen, ob betreffende Daten verarbeitet werden und auf Auskunft über diese Daten sowie auf weitere
              Informationen und Kopie der Daten.</li>
            <li><strong>Recht auf Berichtigung (Art. 16 DSGVO):</strong> Sie haben das Recht, die Vervollständigung
              der Sie betreffenden Daten oder die Berichtigung unrichtiger Daten zu verlangen.</li>
            <li><strong>Recht auf Löschung (Art. 17 DSGVO):</strong> Sie haben das Recht zu verlangen, dass
              betreffende Daten unverzüglich gelöscht werden, bzw. alternativ eine Einschränkung der Verarbeitung
              der Daten zu verlangen.</li>
            <li><strong>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO):</strong> Sie haben das Recht,
              die Einschränkung der Verarbeitung Ihrer Daten zu verlangen.</li>
            <li><strong>Recht auf Datenübertragbarkeit (Art. 20 DSGVO):</strong> Sie haben das Recht, die Sie
              betreffenden Daten in einem strukturierten, gängigen und maschinenlesbaren Format zu erhalten.</li>
            <li><strong>Widerspruchsrecht (Art. 21 DSGVO):</strong> Sie haben das Recht, aus Gründen, die sich
              aus Ihrer besonderen Situation ergeben, jederzeit gegen die Verarbeitung der Sie betreffenden Daten
              Widerspruch einzulegen.</li>
            <li><strong>Recht auf Widerruf erteilter Einwilligungen (Art. 7 Abs. 3 DSGVO):</strong> Sie haben das
              Recht, erteilte Einwilligungen jederzeit zu widerrufen. Dies hat zur Folge, dass wir die Datenverarbeitung,
              die auf dieser Einwilligung beruhte, für die Zukunft nicht mehr fortführen.</li>
            <li><strong>Beschwerderecht bei einer Aufsichtsbehörde (Art. 77 DSGVO):</strong> Unbeschadet eines
              anderweitigen verwaltungsrechtlichen oder gerichtlichen Rechtsbehelfs steht Ihnen das Recht auf
              Beschwerde bei einer Aufsichtsbehörde zu. Zuständige Aufsichtsbehörde ist die Landesbeauftragte
              für Datenschutz und Informationsfreiheit Nordrhein-Westfalen, Postfach 20 04 44, 40102 Düsseldorf,
              E-Mail: poststelle@ldi.nrw.de.</li>
          </ul>

          <h3>9. Datenübermittlung in Drittländer</h3>
          <p>
            Eine Übermittlung personenbezogener Daten in Drittländer (außerhalb der EU/des EWR) findet grundsätzlich
            nicht statt. Sofern Sie der Nutzung von Marketing-Cookies (Meta Pixel) zustimmen, können Daten an
            Meta Platforms Inc. in den USA übermittelt werden. Die Übermittlung erfolgt auf Grundlage des
            EU-US Data Privacy Framework (Angemessenheitsbeschluss der EU-Kommission gemäß Art. 45 DSGVO).
          </p>

          <h3>10. Änderungen dieser Datenschutzerklärung</h3>
          <p>
            Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit sie stets den aktuellen
            rechtlichen Anforderungen entspricht oder um Änderungen unserer Leistungen in der Datenschutzerklärung
            umzusetzen. Für Ihren erneuten Besuch gilt dann die neue Datenschutzerklärung.
          </p>

          <h3>11. SSL-/TLS-Verschlüsselung</h3>
          <p>
            Diese Website nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte,
            wie zum Beispiel Anfragen, die Sie an uns als Seitenbetreiber senden, eine SSL-/TLS-Verschlüsselung.
            Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von „http://" auf
            „https://" wechselt und an dem Schloss-Symbol in Ihrer Browserzeile.
          </p>
        </div>
      </main>
    </div>
  );
}
