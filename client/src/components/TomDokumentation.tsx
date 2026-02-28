import { useState } from "react";
import { Shield, Lock, Database, Eye, AlertTriangle, Settings, FileText, Users, Server, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";

interface TomSection {
  id: string;
  icon: typeof Shield;
  title: string;
  items: { label: string; status: "implemented" | "partial" | "planned"; detail: string }[];
}

const tomSections: TomSection[] = [
  {
    id: "encryption",
    icon: Lock,
    title: "Verschlüsselung & Übertragung",
    items: [
      { label: "TLS/HTTPS auf allen Endpunkten", status: "implemented", detail: "Replit stellt automatisch TLS-Zertifikate für alle Deployments bereit. Alle Verbindungen sind HTTPS-verschlüsselt." },
      { label: "Verschlüsselung ruhender Daten", status: "implemented", detail: "PostgreSQL-Datenbank wird über Replit gehostet. Replit verwaltet die Infrastruktur-Verschlüsselung (AES-256 at rest). Admin-Passwörter werden als Umgebungsvariablen (Secrets) geschützt gespeichert, nicht im Klartext in der Datenbank." },
      { label: "Session-Sicherheit", status: "implemented", detail: "Express-Sessions mit secure & httpOnly Cookies, SameSite=lax, 7 Tage Laufzeit, serverseitige Speicherung in PostgreSQL." },
    ],
  },
  {
    id: "access",
    icon: Users,
    title: "Zugriffsmanagement",
    items: [
      { label: "Rollenbasierte Zugriffskontrolle", status: "implemented", detail: "Admin-Bereich ist durch Session-basierte Authentifizierung geschützt. Nur autorisierte Benutzer mit gültigem Username/Passwort erhalten Zugang." },
      { label: "Admin-Authentifizierung", status: "implemented", detail: "Benutzername und Passwort werden über sichere Umgebungsvariablen (Replit Secrets) verwaltet. Login über verstecktes Modal (Triple-Click Footer-Logo)." },
      { label: "Zugriffsprotokollierung", status: "implemented", detail: "Admin-Login-Versuche werden über Server-Konsolenlogs (stdout) protokolliert. Replit stellt Deployment-Logs bereit. Dediziertes Audit-Log-System mit unveränderlicher Protokollierung aller datenschutzrelevanten Aktionen (Löschungen, Consent-Änderungen, KI-Pseudonymisierung) ist implementiert." },
    ],
  },
  {
    id: "backup",
    icon: Database,
    title: "Backups & Löschung",
    items: [
      { label: "Regelmäßige Backups", status: "implemented", detail: "Replit PostgreSQL-Datenbank wird automatisch gesichert. Zusätzlich erstellt Replit Projekt-Checkpoints." },
      { label: "Datenlöschung", status: "implemented", detail: "Leads können über das Admin-Dashboard gelöscht werden. Analytics-Daten haben eine maximale Aufbewahrungsfrist von 90 Tagen." },
      { label: "Wiederherstellungsprozesse", status: "implemented", detail: "Replit-Checkpoints ermöglichen die Wiederherstellung des gesamten Projektzustands inkl. Datenbank." },
    ],
  },
  {
    id: "logging",
    icon: Eye,
    title: "Logging & Monitoring",
    items: [
      { label: "Sicherheitsrelevante Protokollierung", status: "implemented", detail: "HTTP-Requests werden über Express-Logging (Methode, Pfad, Status, Dauer) protokolliert. Dediziertes Audit-Log-System protokolliert alle datenschutzrelevanten Aktionen (Löschungen, Consent, KI-Pseudonymisierung) unveränderlich in der Datenbank." },
      { label: "Analytics-Monitoring", status: "implemented", detail: "Eigenes Analytics-System mit Dashboard-Übersicht über Seitenaufrufe, Conversions und Nutzerverhalten." },
      { label: "Log-Aufbewahrung", status: "implemented", detail: "Server-Logs: maximal 30 Tage. Analytics-Daten: maximal 90 Tage. Getrennt von Anwendungsdaten." },
    ],
  },
  {
    id: "incident",
    icon: AlertTriangle,
    title: "Incident- & Schwachstellenmanagement",
    items: [
      { label: "Dependency-Management", status: "planned", detail: "NPM-Pakete können über npm audit auf Schwachstellen geprüft werden. Replit-Plattform erhält automatische Sicherheitsupdates. Regelmäßige manuelle Prüfung empfohlen." },
      { label: "Incident-Response", status: "planned", detail: "Geplant: Bei Sicherheitsvorfällen sofortige Isolierung, Analyse und Benachrichtigung betroffener Personen innerhalb von 72 Stunden gemäß Art. 33 DSGVO. Formaler Incident-Response-Plan wird erstellt." },
      { label: "Plattform-Sicherheit", status: "implemented", detail: "Replit betreibt die Infrastruktur mit automatischen Sicherheitsupdates und Netzwerkisolierung der Container. Details in der Replit-Sicherheitsdokumentation." },
    ],
  },
  {
    id: "privacy-design",
    icon: Settings,
    title: "Datenschutz-by-Design & Default",
    items: [
      { label: "Datenminimierung", status: "implemented", detail: "Kontaktformular erhebt nur notwendige Pflichtfelder (Name, E-Mail, Telefon). Optionale Felder sind klar gekennzeichnet." },
      { label: "Privacy-freundliche Voreinstellungen", status: "implemented", detail: "Kein Tracking ohne explizite Einwilligung. Cookie-Banner zeigt standardmäßig alle optionalen Cookies als deaktiviert." },
      { label: "Anonymisierung im Analytics", status: "implemented", detail: "Eigenes Analytics-System speichert keine IP-Adressen. Session-IDs sind zufällig generiert und nicht personenbezogen zuordenbar." },
    ],
  },
  {
    id: "dpa",
    icon: FileText,
    title: "Verträge & DPA-Kontrolle",
    items: [
      { label: "DPA mit Replit", status: "implemented", detail: "Replit stellt ein Data Processing Agreement (DPA) bereit: https://replit.com/dpa. Dieses umfasst Standardvertragsklauseln (SCCs) für USA-Transfers." },
      { label: "Sub-Processor-Übersicht", status: "implemented", detail: "Replit dokumentiert Sub-Processor in ihrem DPA. IONOS (E-Mail-Versand) ist als weiterer Auftragsverarbeiter dokumentiert." },
      { label: "E-Mail-Dienstleister", status: "implemented", detail: "IONOS SE (Deutschland) für E-Mail-Versand. Server in der EU, DSGVO-konform." },
    ],
  },
  {
    id: "hosting",
    icon: Server,
    title: "Hosting & Drittlandübermittlung",
    items: [
      { label: "Hosting bei Replit", status: "implemented", detail: "Replit, Inc., 702 Marshall St, Redwood City, CA 94063, USA. Hosting auf US-Servern mit DPA und SCCs als Garantie." },
      { label: "Drittland-Garantien", status: "implemented", detail: "Standardvertragsklauseln (SCCs) gemäß Replit-DPA. Zusätzlich: TLS-Verschlüsselung aller Datenübertragungen, minimale Datenspeicherung." },
      { label: "Meta Pixel (bei Einwilligung)", status: "partial", detail: "Meta Pixel wird nur bei expliziter Marketing-Einwilligung geladen. Datenübermittlung an Meta Platforms Ireland Ltd. auf Basis EU-US DPF." },
    ],
  },
];

const statusLabels = {
  implemented: { label: "Umgesetzt", className: "bg-green-500/10 text-green-500 border-green-500/20" },
  partial: { label: "Teilweise", className: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" },
  planned: { label: "Geplant", className: "bg-blue-500/10 text-blue-500 border-blue-500/20" },
};

export default function TomDokumentation() {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());

  const toggleSection = (id: string) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const totalItems = tomSections.reduce((sum, s) => sum + s.items.length, 0);
  const implementedItems = tomSections.reduce((sum, s) => sum + s.items.filter((i) => i.status === "implemented").length, 0);

  return (
    <div className="space-y-6" data-testid="tom-dokumentation">
      <div className="flex items-start gap-4 p-4 bg-primary/5 border border-primary/10 rounded-xl">
        <Shield className="h-6 w-6 text-primary shrink-0 mt-0.5" />
        <div>
          <h3 className="font-semibold text-sm mb-1">Technische & Organisatorische Maßnahmen (TOM)</h3>
          <p className="text-xs text-muted-foreground">
            Dokumentation gemäß Art. 32 DSGVO. Diese Übersicht ist nur für autorisierte Administratoren zugänglich
            und enthält detaillierte technische Nachweise zu den eingesetzten Sicherheitsmaßnahmen.
          </p>
          <div className="flex items-center gap-4 mt-3">
            <div className="text-xs">
              <span className="font-medium text-foreground">{implementedItems}/{totalItems}</span>{" "}
              <span className="text-muted-foreground">Maßnahmen umgesetzt</span>
            </div>
            <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden max-w-48">
              <div
                className="h-full bg-primary rounded-full transition-all"
                style={{ width: `${(implementedItems / totalItems) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-xl">
        <p className="text-xs text-amber-600 dark:text-amber-400">
          <strong>Vertraulich:</strong> Diese Dokumentation ist nur für den internen Gebrauch bestimmt und darf nicht
          öffentlich zugänglich gemacht werden. In der öffentlichen Datenschutzerklärung wird nur eine allgemeine
          Zusammenfassung der TOM angegeben.
        </p>
      </div>

      <div className="grid gap-3">
        {tomSections.map((section) => {
          const Icon = section.icon;
          const isExpanded = expandedSections.has(section.id);
          const sectionImplemented = section.items.filter((i) => i.status === "implemented").length;

          return (
            <div key={section.id} className="border border-border rounded-xl overflow-hidden">
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full flex items-center gap-3 p-4 hover:bg-muted/50 transition-colors text-left"
                data-testid={`tom-section-${section.id}`}
              >
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{section.title}</p>
                  <p className="text-xs text-muted-foreground">{sectionImplemented}/{section.items.length} Maßnahmen</p>
                </div>
                {isExpanded ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
              </button>

              {isExpanded && (
                <div className="border-t border-border divide-y divide-border">
                  {section.items.map((item, i) => {
                    const s = statusLabels[item.status];
                    return (
                      <div key={i} className="p-4 space-y-2">
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${s.className}`}>
                            {s.label}
                          </span>
                          <span className="text-sm font-medium">{item.label}</span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">{item.detail}</p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="p-4 border border-border rounded-xl space-y-3">
        <h4 className="text-sm font-semibold flex items-center gap-2">
          <FileText className="h-4 w-4" />
          Referenzen & Verträge
        </h4>
        <div className="space-y-2">
          <a
            href="https://replit.com/dpa"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs text-primary hover:underline"
            data-testid="link-replit-dpa"
          >
            <ExternalLink className="h-3 w-3" />
            Replit Data Processing Agreement (DPA)
          </a>
          <a
            href="https://replit.com/site/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs text-primary hover:underline"
            data-testid="link-replit-privacy"
          >
            <ExternalLink className="h-3 w-3" />
            Replit Privacy Policy
          </a>
          <a
            href="https://www.facebook.com/privacy/policy/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs text-primary hover:underline"
            data-testid="link-meta-privacy"
          >
            <ExternalLink className="h-3 w-3" />
            Meta Platforms Datenschutzrichtlinie
          </a>
        </div>
      </div>

      <p className="text-[10px] text-muted-foreground text-center">
        Letzte Aktualisierung: 27.02.2026 · Zugriff nur für autorisierte Administratoren
      </p>
    </div>
  );
}
