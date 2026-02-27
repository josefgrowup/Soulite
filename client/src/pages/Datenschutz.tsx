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
          <p className="text-muted-foreground text-xs">Letzte Änderung: 27.02.2026</p>

          <h3>1. Verantwortlicher</h3>
          <p>
            Soulite, Tielmann, Ogorodnikov GbR<br />
            Mecklenburger Weg 14<br />
            33102 Paderborn<br />
            Telefon: 017682363328<br />
            E-Mail: info@soulite.net<br />
            Vertreten durch die Gesellschafter: Denis Tielmann und Alexander Ogorodnikov
          </p>

          <h3>2. Geltungsbereich</h3>
          <p>
            Diese Datenschutzerklärung gilt für die Nutzung unserer Web-App, die wir auf der Plattform
            Replit, Inc. (Replit) betreiben, sowie für alle damit verbundenen Dienste und Kommunikationswege.
          </p>

          <h3>3. Hosting / Auftragsverarbeiter</h3>
          <p>
            Unsere Web-App und die gespeicherten personenbezogenen Daten werden auf den Servern von
            Replit, Inc., 702 Marshall St, Redwood City, CA 94063, USA, gehostet. Replit handelt als
            Auftragsverarbeiter (Data Processor). Die Verarbeitung durch Replit erfolgt auf Grundlage
            eines Data Processing Agreement (DPA) zwischen uns und Replit sowie der in diesem DPA
            genannten technischen und organisatorischen Maßnahmen.
          </p>
          <p>
            Details zur Replit-DPA:{" "}
            <a href="https://replit.com/dpa" target="_blank" rel="noopener noreferrer" className="text-primary">
              https://replit.com/dpa
            </a>
          </p>

          <h3>4. Datenkategorien</h3>
          <p>Je nach Funktion können folgende Daten verarbeitet werden:</p>
          <ul>
            <li>Bestandsdaten: Vorname, Nachname, Unternehmen</li>
            <li>Kontaktdaten: E-Mail-Adresse, Telefonnummer</li>
            <li>Inhaltsdaten: Eingaben in Formularen (Nachricht, Website-URL, geplante Nutzung)</li>
            <li>Nutzungsdaten: besuchte Seiten, Verweildauer, Klickverhalten, Scroll-Tiefe (nur bei Einwilligung, anonymisiert)</li>
            <li>Technische Logdaten: IP-Adresse (nur in Server-Logs, nicht in Analytics), Zugriffszeiten, Browser-Typ, Gerätetyp</li>
          </ul>

          <h3>5. Zweck der Verarbeitung</h3>
          <p>
            Bereitstellung, Betrieb und Wartung der Web-App; Bearbeitung von Kontaktanfragen und Anbahnung
            von Geschäftsbeziehungen; Kommunikation mit Nutzern; anonymisierte Analyse des Nutzerverhaltens
            (nur bei Einwilligung); IT-Sicherheit und Missbrauchsabwehr; Erfüllung gesetzlicher Pflichten.
          </p>

          <h3>6. Rechtsgrundlagen (Art. 6 Abs. 1 DSGVO)</h3>
          <p>Die Verarbeitung erfolgt je nach Zweck auf folgenden Rechtsgrundlagen:</p>
          <ul>
            <li><strong>Art. 6 Abs. 1 lit. a DSGVO (Einwilligung):</strong> Analytics- und Marketing-Cookies
              werden nur nach expliziter Einwilligung über unser Cookie-Banner gesetzt.</li>
            <li><strong>Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung):</strong> Verarbeitung von
              Kontaktformulardaten zur Bearbeitung Ihrer Anfrage und Anbahnung einer Geschäftsbeziehung.</li>
            <li><strong>Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse):</strong> Technisch notwendige
              Cookies (Session-Verwaltung), Server-Logfiles, IT-Sicherheit.</li>
          </ul>

          <h3>7. Kontaktformular</h3>
          <p>
            Bei der Kontaktaufnahme über unser Kontaktformular werden folgende Daten verarbeitet:
          </p>
          <p><strong>Pflichtfelder:</strong></p>
          <ul>
            <li>Name</li>
            <li>E-Mail-Adresse</li>
            <li>Telefonnummer</li>
          </ul>
          <p><strong>Optionale Felder:</strong></p>
          <ul>
            <li>Unternehmen</li>
            <li>Website</li>
            <li>Geplante Nutzung</li>
            <li>Nachricht</li>
          </ul>
          <p>
            <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen) sowie
            Art. 6 Abs. 1 lit. a DSGVO (Einwilligung durch aktives Absenden mit Bestätigung der Datenschutzerklärung).<br />
            <strong>Speicherdauer:</strong> Die Daten werden gelöscht, sobald sie für den Zweck der Erhebung
            nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten bestehen.<br />
            <strong>E-Mail-Bestätigung:</strong> Nach Absenden des Formulars erhalten Sie eine automatische
            Bestätigungs-E-Mail. Der Versand erfolgt über IONOS SE (Deutschland, smtp.ionos.de). IONOS
            verarbeitet dabei Ihre E-Mail-Adresse zum Zweck der Zustellung. IONOS ist ein deutscher Anbieter
            mit Servern in der EU.
          </p>

          <h3>8. Cookies und Einwilligungsmanagement</h3>
          <p>
            Wir setzen Cookies und vergleichbare Technologien ein. Cookies sind kleine Textdateien,
            die auf Ihrem Endgerät gespeichert werden.
          </p>
          <h4>8.1 Notwendige Cookies</h4>
          <p>
            Technisch notwendige Cookies werden ohne Ihre Einwilligung gesetzt (§ 25 Abs. 2 TDDDG),
            da sie für den ordnungsgemäßen Betrieb der Website unerlässlich sind.
          </p>
          <table className="text-xs">
            <thead>
              <tr>
                <th className="text-left p-2 border-b">Name</th>
                <th className="text-left p-2 border-b">Zweck</th>
                <th className="text-left p-2 border-b">Dauer</th>
                <th className="text-left p-2 border-b">Rechtsgrundlage</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-2 border-b">connect.sid</td>
                <td className="p-2 border-b">Session-Verwaltung</td>
                <td className="p-2 border-b">7 Tage</td>
                <td className="p-2 border-b">Art. 6 (1) f DSGVO</td>
              </tr>
            </tbody>
          </table>
          <h4>8.2 Analytics (nur bei Einwilligung)</h4>
          <p>
            Wir verwenden ein <strong>eigenes, selbst gehostetes Analytics-System</strong>. Es werden
            keine Daten an Drittanbieter übermittelt. <strong>Keine IP-Adressen werden gespeichert.</strong>{" "}
            Die Erhebung erfolgt ausschließlich nach Ihrer ausdrücklichen Einwilligung über unser Cookie-Banner.
            Unser Analytics-System verwendet keine Cookies, sondern ausschließlich sessionStorage und localStorage
            im Browser, die nach Schließen des Browsers bzw. bei Widerruf der Einwilligung gelöscht werden.
          </p>
          <table className="text-xs">
            <thead>
              <tr>
                <th className="text-left p-2 border-b">Speicher</th>
                <th className="text-left p-2 border-b">Zweck</th>
                <th className="text-left p-2 border-b">Dauer</th>
                <th className="text-left p-2 border-b">Rechtsgrundlage</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-2 border-b">scs_session_id (sessionStorage)</td>
                <td className="p-2 border-b">Anonyme Session-Zuordnung</td>
                <td className="p-2 border-b">Sitzung (max. 30 Min.)</td>
                <td className="p-2 border-b">Art. 6 (1) a DSGVO</td>
              </tr>
              <tr>
                <td className="p-2 border-b">scs_cookie_consent (localStorage)</td>
                <td className="p-2 border-b">Speicherung Ihrer Cookie-Einstellungen</td>
                <td className="p-2 border-b">Bis zum Widerruf</td>
                <td className="p-2 border-b">Art. 6 (1) f DSGVO</td>
              </tr>
            </tbody>
          </table>
          <p><strong>Erhobene Daten bei Einwilligung:</strong></p>
          <ul>
            <li>Besuchte Seiten und Verweildauer</li>
            <li>Scroll-Tiefe (prozentual)</li>
            <li>Gerätekategorie (Desktop/Tablet/Mobil) und Browser-Typ</li>
            <li>Viewport-Größe</li>
            <li>Referrer-URL</li>
            <li>Anonymisiertes Klickverhalten</li>
            <li>Formular-Interaktionen (Start/Abschluss, ohne Inhalte)</li>
          </ul>
          <p>
            <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG.<br />
            <strong>Speicherdauer:</strong> Maximal 90 Tage.<br />
            <strong>Widerruf:</strong> Jederzeit über „Cookie-Einstellungen" in der Fußzeile. Bei Widerruf
            werden alle Tracking-Listener sofort entfernt und kein weiteres Tracking durchgeführt.
            Die Rechtmäßigkeit der bis zum Widerruf erfolgten Verarbeitung bleibt unberührt (Art. 7 Abs. 3 DSGVO).
          </p>
          <h4>8.3 Marketing-Cookies (nur bei Einwilligung)</h4>
          <p>
            Mit Ihrer Zustimmung in der Kategorie „Marketing" kann das Meta Pixel (Facebook Pixel) geladen werden.
            Dieses ermöglicht die Analyse der Nutzung unserer Website für Werbezwecke.
          </p>
          <p>
            <strong>Anbieter:</strong> Meta Platforms Ireland Limited, 4 Grand Canal Square, Dublin 2, Irland.<br />
            <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG.<br />
            <strong>Datenschutzhinweise von Meta:</strong>{" "}
            <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer" className="text-primary">
              https://www.facebook.com/privacy/policy/
            </a><br />
            <strong>Widerruf:</strong> Durch Änderung der Cookie-Einstellungen wird das Meta Pixel vollständig entfernt.
          </p>

          <h3>9. Drittlandübermittlung</h3>
          <p>
            Da unsere Web-App bei Replit, Inc. (USA) gehostet wird, werden Daten in die USA übermittelt.
            Für diese Übermittlung nutzen wir die in der Replit-DPA vorgesehenen geeigneten Garantien,
            insbesondere Standardvertragsklauseln (SCCs) gemäß Art. 46 Abs. 2 lit. c DSGVO.
          </p>
          <p>
            Sofern Sie der Nutzung von Marketing-Cookies (Meta Pixel) zustimmen, können Daten zusätzlich
            an Meta Platforms Inc. in den USA übermittelt werden. Die Übermittlung erfolgt auf Grundlage
            des EU-US Data Privacy Framework (Angemessenheitsbeschluss der EU-Kommission gemäß Art. 45 DSGVO).
          </p>
          <p>
            Details zur Replit-DPA und den eingesetzten Garantien:{" "}
            <a href="https://replit.com/dpa" target="_blank" rel="noopener noreferrer" className="text-primary">
              https://replit.com/dpa
            </a>
          </p>

          <h3>10. Sub-Processor</h3>
          <p>
            Replit kann Sub-Processor einsetzen; Informationen hierzu finden sich im Replit-DPA.
            Wir überprüfen und überwachen Replit als Auftragsverarbeiter im Rahmen unserer Pflichten.
            Weitere von uns eingesetzte Dienstleister:
          </p>
          <ul>
            <li><strong>IONOS SE</strong> (Deutschland) – E-Mail-Versand über SMTP. Server in der EU, DSGVO-konform.</li>
          </ul>

          <h3>11. Speicherdauer</h3>
          <p>
            Daten werden gelöscht, sobald sie für die Zwecke nicht mehr erforderlich sind, sofern keine
            gesetzlichen Aufbewahrungspflichten bestehen. Beispielhafte Fristen:
          </p>
          <ul>
            <li><strong>Kontaktdaten:</strong> bis 3 Jahre nach Abschluss der Konversation (§ 195 BGB Verjährungsfrist)</li>
            <li><strong>Steuerrelevante Daten:</strong> 6 bzw. 10 Jahre (§ 147 AO, § 257 HGB)</li>
            <li><strong>Server-Logdaten:</strong> maximal 30 Tage</li>
            <li><strong>Analytics-Daten:</strong> maximal 90 Tage</li>
            <li><strong>Cookie-Einwilligungen:</strong> 12 Monate (Nachweis gemäß Art. 7 Abs. 1 DSGVO)</li>
          </ul>

          <h3>12. Ihre Rechte als betroffene Person</h3>
          <p>
            Ihnen stehen als betroffene Person nach der DSGVO verschiedene Rechte zu:
          </p>
          <ul>
            <li><strong>Auskunftsrecht (Art. 15 DSGVO):</strong> Bestätigung über Verarbeitung und Auskunft über gespeicherte Daten.</li>
            <li><strong>Recht auf Berichtigung (Art. 16 DSGVO):</strong> Korrektur unrichtiger Daten.</li>
            <li><strong>Recht auf Löschung (Art. 17 DSGVO):</strong> Unverzügliche Löschung, soweit keine Aufbewahrungspflichten bestehen.</li>
            <li><strong>Recht auf Einschränkung (Art. 18 DSGVO):</strong> Einschränkung der Verarbeitung unter bestimmten Voraussetzungen.</li>
            <li><strong>Recht auf Datenübertragbarkeit (Art. 20 DSGVO):</strong> Erhalt Ihrer Daten in einem strukturierten, maschinenlesbaren Format.</li>
            <li><strong>Widerspruchsrecht (Art. 21 DSGVO):</strong> Widerspruch gegen Verarbeitung auf Basis berechtigter Interessen.</li>
            <li><strong>Recht auf Widerruf (Art. 7 Abs. 3 DSGVO):</strong> Jederzeit widerrufbare Einwilligung für die Zukunft.</li>
            <li><strong>Beschwerderecht (Art. 77 DSGVO):</strong> Beschwerde bei der zuständigen Aufsichtsbehörde.</li>
          </ul>
          <p>
            Anfragen richten Sie an: <a href="mailto:info@soulite.net" className="text-primary">info@soulite.net</a>
          </p>
          <p>
            <strong>Zuständige Aufsichtsbehörde:</strong><br />
            Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen<br />
            Postfach 20 04 44, 40102 Düsseldorf<br />
            E-Mail: poststelle@ldi.nrw.de
          </p>

          <h3>13. Technische und organisatorische Maßnahmen (TOM)</h3>
          <p>
            Wir treffen nach Maßgabe der gesetzlichen Vorgaben unter Berücksichtigung des Stands der Technik
            geeignete technische und organisatorische Maßnahmen, um ein dem Risiko angemessenes Schutzniveau
            zu gewährleisten (Art. 32 DSGVO). Zu den Maßnahmen gehören insbesondere:
          </p>
          <ul>
            <li>TLS/HTTPS-Verschlüsselung aller Datenübertragungen</li>
            <li>Verschlüsselung ruhender Daten auf Datenbankebene</li>
            <li>Rollenbasierte Zugriffskontrolle mit Least-Privilege-Prinzip</li>
            <li>Regelmäßige, verschlüsselte Backups mit dokumentierten Aufbewahrungsfristen</li>
            <li>Protokollierung sicherheitsrelevanter Ereignisse</li>
            <li>Privacy-by-Design: Datenminimierung, keine IP-Speicherung im Analytics</li>
            <li>Automatische Sicherheitsupdates der Hosting-Plattform</li>
          </ul>
          <p>
            Detaillierte technische Nachweise zu den eingesetzten Sicherheitsmaßnahmen werden intern im
            Admin-Bereich dokumentiert und sind nicht öffentlich zugänglich.
          </p>

          <h3>14. SSL-/TLS-Verschlüsselung</h3>
          <p>
            Diese Website nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte
            eine SSL-/TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie an „https://" in der
            Adresszeile Ihres Browsers und dem Schloss-Symbol.
          </p>

          <h3>15. Änderungen dieser Datenschutzerklärung</h3>
          <p>
            Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit sie stets den aktuellen
            rechtlichen Anforderungen entspricht. Für Ihren erneuten Besuch gilt dann die neue Datenschutzerklärung.
          </p>

          <div className="mt-8 p-4 bg-muted/50 rounded-xl text-xs text-muted-foreground">
            <p>
              <strong>Rechtlicher Hinweis:</strong> Diese Datenschutzerklärung wurde mit größter Sorgfalt erstellt.
              Sie stellt keine Rechtsberatung dar. Die konkrete Wirksamkeit der Maßnahmen hängt von der technischen
              Umsetzung, der Replit-DPA und dem konkreten Datenfluss ab. Bei Unsicherheit empfehlen wir die Prüfung
              durch einen in Deutschland zugelassenen Rechtsanwalt.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
