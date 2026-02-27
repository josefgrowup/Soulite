import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import {
  Trash2, Clock, ShieldCheck, FileText, Search, Download,
  CheckCircle, PauseCircle, ShieldOff, ChevronDown, ChevronUp,
  AlertTriangle, Plus, ExternalLink, X,
} from "lucide-react";

interface DeletionProposal {
  id: number;
  contactId: number;
  suggestedOn: string;
  reviewDeadline: string;
  status: string;
  note: string | null;
  contactName?: string;
  contactEmail?: string;
}

interface AuditLog {
  id: number;
  recordType: string;
  recordId: number | null;
  action: string;
  performedBy: string;
  metadata: any;
  createdAt: string;
}

interface ComplianceDocument {
  id: number;
  title: string;
  type: string;
  description: string | null;
  url: string | null;
  version: string | null;
  uploadedBy: string;
  createdAt: string;
}

const PROPOSAL_STATUS_LABELS: Record<string, { label: string; className: string }> = {
  open: { label: "Offen", className: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" },
  confirmed: { label: "Bestätigt", className: "bg-red-500/10 text-red-500 border-red-500/20" },
  postponed: { label: "Ausgesetzt", className: "bg-blue-500/10 text-blue-500 border-blue-500/20" },
  exempt: { label: "Ausgenommen", className: "bg-green-500/10 text-green-500 border-green-500/20" },
  auto_advanced: { label: "Auto-Gelöscht", className: "bg-orange-500/10 text-orange-500 border-orange-500/20" },
};

const ACTION_LABELS: Record<string, string> = {
  deletion_proposal_created: "Löschvorschlag erstellt",
  deletion_confirmed: "Löschung bestätigt",
  deletion_postponed: "Löschung ausgesetzt",
  deletion_exempted: "Von Löschung ausgenommen",
  soft_delete: "Soft-Delete durchgeführt",
  hard_delete: "Endgültig gelöscht",
  contact_deleted: "Kontakt gelöscht",
  ki_payload_pseudonymized: "KI-Payload pseudonymisiert",
  compliance_document_created: "Beleg erstellt",
  compliance_document_deleted: "Beleg gelöscht",
};

const DOC_TYPES = ["DPA/AVV", "Zertifikat", "Consent-Test", "Backup-Log", "PenTest", "VVT", "Sonstiges"];

export default function CompliancePanel() {
  return (
    <div className="space-y-4" data-testid="compliance-panel">
      <Tabs defaultValue="proposals">
        <TabsList>
          <TabsTrigger value="proposals" data-testid="tab-compliance-proposals">
            <Trash2 className="h-4 w-4 mr-2" />
            Löschvorschläge
          </TabsTrigger>
          <TabsTrigger value="audit" data-testid="tab-compliance-audit">
            <Clock className="h-4 w-4 mr-2" />
            Audit-Log
          </TabsTrigger>
          <TabsTrigger value="documents" data-testid="tab-compliance-documents">
            <FileText className="h-4 w-4 mr-2" />
            Belege
          </TabsTrigger>
        </TabsList>

        <TabsContent value="proposals"><DeletionProposals /></TabsContent>
        <TabsContent value="audit"><AuditLogView /></TabsContent>
        <TabsContent value="documents"><ComplianceDocuments /></TabsContent>
      </Tabs>
    </div>
  );
}

function DeletionProposals() {
  const { toast } = useToast();
  const [filter, setFilter] = useState<string>("all");
  const [actionModal, setActionModal] = useState<{ type: string; proposal: DeletionProposal } | null>(null);
  const [postponeDays, setPostponeDays] = useState("30");
  const [exemptReason, setExemptReason] = useState("");
  const [postponeNote, setPostponeNote] = useState("");

  const { data: proposals = [], isLoading } = useQuery<DeletionProposal[]>({
    queryKey: ["/api/admin/deletion-proposals"],
  });

  const confirmMut = useMutation({
    mutationFn: (id: number) => apiRequest("POST", `/api/admin/deletion-proposals/${id}/confirm`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/deletion-proposals"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/audit-logs"] });
      toast({ title: "Löschung bestätigt" });
      setActionModal(null);
    },
  });

  const postponeMut = useMutation({
    mutationFn: ({ id, days, note }: { id: number; days: string; note: string }) =>
      apiRequest("POST", `/api/admin/deletion-proposals/${id}/postpone`, { days, note }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/deletion-proposals"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/audit-logs"] });
      toast({ title: "Löschung ausgesetzt" });
      setActionModal(null);
    },
  });

  const exemptMut = useMutation({
    mutationFn: ({ id, reason }: { id: number; reason: string }) =>
      apiRequest("POST", `/api/admin/deletion-proposals/${id}/exempt`, { reason }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/deletion-proposals"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/audit-logs"] });
      toast({ title: "Von Löschung ausgenommen" });
      setActionModal(null);
    },
  });

  const filtered = filter === "all" ? proposals : proposals.filter((p) => p.status === filter);

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-4 p-4 bg-amber-500/5 border border-amber-500/10 rounded-xl">
        <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium mb-1">Löschvorschlags-System (Art. 17 DSGVO)</p>
          <p className="text-xs text-muted-foreground">
            Kontaktdaten werden 12 Monate nach Abschluss zur Löschprüfung vorgeschlagen. Sie haben 14 Tage
            zur Entscheidung. Ohne Reaktion erfolgt automatisch ein Soft-Delete, 30 Tage später die endgültige Löschung.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {["all", "open", "confirmed", "postponed", "exempt", "auto_advanced"].map((s) => (
          <Button
            key={s}
            size="sm"
            variant={filter === s ? "default" : "outline"}
            onClick={() => setFilter(s)}
            className="text-xs rounded-lg"
            data-testid={`filter-${s}`}
          >
            {s === "all" ? "Alle" : PROPOSAL_STATUS_LABELS[s]?.label || s}
            {s !== "all" && ` (${proposals.filter((p) => p.status === s).length})`}
          </Button>
        ))}
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground text-sm">Laden...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12 border border-dashed border-border rounded-xl">
          <ShieldCheck className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
          <p className="text-sm text-muted-foreground">Keine Löschvorschläge vorhanden</p>
          <p className="text-xs text-muted-foreground mt-1">Das System prüft täglich abgeschlossene Kontakte</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((p) => {
            const st = PROPOSAL_STATUS_LABELS[p.status] || { label: p.status, className: "" };
            const deadlineDate = new Date(p.reviewDeadline);
            const isOverdue = p.status === "open" && deadlineDate < new Date();

            return (
              <div key={p.id} className="border border-border rounded-xl p-4 space-y-3" data-testid={`proposal-${p.id}`}>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium">{p.contactName || `Kontakt #${p.contactId}`}</p>
                    <p className="text-xs text-muted-foreground">{p.contactEmail}</p>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${st.className}`}>
                    {st.label}
                  </span>
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                  <span>Vorgeschlagen: {new Date(p.suggestedOn).toLocaleDateString("de-DE")}</span>
                  <span className={isOverdue ? "text-red-500 font-medium" : ""}>
                    Frist: {deadlineDate.toLocaleDateString("de-DE")}
                    {isOverdue && " (überfällig!)"}
                  </span>
                </div>
                {p.note && <p className="text-xs text-muted-foreground bg-muted/50 rounded-lg p-2">{p.note}</p>}

                {p.status === "open" && (
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      variant="destructive"
                      className="text-xs rounded-lg"
                      onClick={() => setActionModal({ type: "confirm", proposal: p })}
                      data-testid={`confirm-delete-${p.id}`}
                    >
                      <CheckCircle className="h-3 w-3 mr-1" /> Bestätigen
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-xs rounded-lg"
                      onClick={() => { setPostponeDays("30"); setPostponeNote(""); setActionModal({ type: "postpone", proposal: p }); }}
                      data-testid={`postpone-${p.id}`}
                    >
                      <PauseCircle className="h-3 w-3 mr-1" /> Aussetzen
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-xs rounded-lg"
                      onClick={() => { setExemptReason(""); setActionModal({ type: "exempt", proposal: p }); }}
                      data-testid={`exempt-${p.id}`}
                    >
                      <ShieldOff className="h-3 w-3 mr-1" /> Exempt
                    </Button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {actionModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={(e) => { if (e.target === e.currentTarget) setActionModal(null); }}>
          <div className="bg-card border border-card-border rounded-2xl shadow-2xl p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-sm">
                {actionModal.type === "confirm" && "Löschung bestätigen"}
                {actionModal.type === "postpone" && "Löschung aussetzen"}
                {actionModal.type === "exempt" && "Von Löschung ausnehmen"}
              </h3>
              <button onClick={() => setActionModal(null)}><X className="h-4 w-4" /></button>
            </div>

            <p className="text-xs text-muted-foreground mb-4">
              Kontakt: <strong>{actionModal.proposal.contactName}</strong> ({actionModal.proposal.contactEmail})
            </p>

            {actionModal.type === "confirm" && (
              <div className="space-y-3">
                <p className="text-xs text-red-500">
                  Der Kontakt wird soft-deleted. Nach 30 Tagen erfolgt die endgültige Löschung.
                </p>
                <Button
                  variant="destructive"
                  className="w-full"
                  onClick={() => confirmMut.mutate(actionModal.proposal.id)}
                  disabled={confirmMut.isPending}
                  data-testid="modal-confirm-delete"
                >
                  {confirmMut.isPending ? "..." : "Löschung jetzt bestätigen"}
                </Button>
              </div>
            )}

            {actionModal.type === "postpone" && (
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-medium">Verlängerung (Tage)</label>
                  <div className="flex gap-2 mt-1">
                    {["30", "60", "90"].map((d) => (
                      <Button
                        key={d}
                        size="sm"
                        variant={postponeDays === d ? "default" : "outline"}
                        onClick={() => setPostponeDays(d)}
                        className="text-xs"
                      >
                        {d} Tage
                      </Button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium">Notiz (optional)</label>
                  <Input
                    value={postponeNote}
                    onChange={(e) => setPostponeNote(e.target.value)}
                    placeholder="Grund der Verlängerung"
                    className="mt-1 text-sm"
                    data-testid="input-postpone-note"
                  />
                </div>
                <Button
                  className="w-full"
                  onClick={() => postponeMut.mutate({ id: actionModal.proposal.id, days: postponeDays, note: postponeNote })}
                  disabled={postponeMut.isPending}
                  data-testid="modal-postpone"
                >
                  {postponeMut.isPending ? "..." : `Um ${postponeDays} Tage aussetzen`}
                </Button>
              </div>
            )}

            {actionModal.type === "exempt" && (
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-medium">Begründung (Pflichtfeld)</label>
                  <Textarea
                    value={exemptReason}
                    onChange={(e) => setExemptReason(e.target.value)}
                    placeholder="z.B. steuerrelevant, laufender Vertrag, rechtliche Aufbewahrungspflicht"
                    className="mt-1 text-sm"
                    rows={3}
                    data-testid="input-exempt-reason"
                  />
                </div>
                <Button
                  className="w-full"
                  onClick={() => exemptMut.mutate({ id: actionModal.proposal.id, reason: exemptReason })}
                  disabled={exemptMut.isPending || !exemptReason.trim()}
                  data-testid="modal-exempt"
                >
                  {exemptMut.isPending ? "..." : "Als Exempt markieren"}
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function AuditLogView() {
  const [searchTerm, setSearchTerm] = useState("");
  const [expanded, setExpanded] = useState<Set<number>>(new Set());

  const { data: logs = [], isLoading } = useQuery<AuditLog[]>({
    queryKey: ["/api/admin/audit-logs"],
  });

  const filtered = searchTerm
    ? logs.filter((l) =>
        l.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.recordType.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.performedBy.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : logs;

  const toggleExpand = (id: number) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-4 p-4 bg-primary/5 border border-primary/10 rounded-xl">
        <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium mb-1">Audit-Protokoll (Art. 5 Abs. 2 DSGVO – Rechenschaftspflicht)</p>
          <p className="text-xs text-muted-foreground">
            Alle datenschutzrelevanten Aktionen werden unveränderlich protokolliert.
            Aufbewahrung: Löschvorgänge mind. 12 Monate, Consent-Logs mind. 5 Jahre.
          </p>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Suche nach Aktion, Typ oder Akteur..."
          className="pl-10 text-sm"
          data-testid="search-audit"
        />
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground text-sm">Laden...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12 border border-dashed border-border rounded-xl">
          <Clock className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
          <p className="text-sm text-muted-foreground">Keine Audit-Einträge gefunden</p>
        </div>
      ) : (
        <div className="space-y-1">
          {filtered.map((log) => (
            <div key={log.id} className="border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => toggleExpand(log.id)}
                className="w-full flex items-center gap-3 p-3 hover:bg-muted/50 transition-colors text-left"
                data-testid={`audit-${log.id}`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-medium">
                      {ACTION_LABELS[log.action] || log.action}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
                      {log.recordType}
                    </span>
                    {log.recordId && (
                      <span className="text-[10px] text-muted-foreground">#{log.recordId}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-[10px] text-muted-foreground">
                    <span>{new Date(log.createdAt).toLocaleString("de-DE")}</span>
                    <span>von: {log.performedBy}</span>
                  </div>
                </div>
                {expanded.has(log.id) ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
              </button>
              {expanded.has(log.id) && log.metadata && (
                <div className="border-t border-border p-3 bg-muted/30">
                  <pre className="text-[10px] text-muted-foreground whitespace-pre-wrap break-all">
                    {JSON.stringify(log.metadata, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <p className="text-[10px] text-muted-foreground text-center">
        {filtered.length} von {logs.length} Einträgen · Letzte Aktualisierung: {new Date().toLocaleString("de-DE")}
      </p>
    </div>
  );
}

function ComplianceDocuments() {
  const { toast } = useToast();
  const [showAdd, setShowAdd] = useState(false);
  const [newDoc, setNewDoc] = useState({ title: "", type: "DPA/AVV", description: "", url: "", version: "1.0" });

  const { data: docs = [], isLoading } = useQuery<ComplianceDocument[]>({
    queryKey: ["/api/admin/compliance-documents"],
  });

  const createMut = useMutation({
    mutationFn: (doc: typeof newDoc) => apiRequest("POST", "/api/admin/compliance-documents", doc),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/compliance-documents"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/audit-logs"] });
      toast({ title: "Beleg hinzugefügt" });
      setShowAdd(false);
      setNewDoc({ title: "", type: "DPA/AVV", description: "", url: "", version: "1.0" });
    },
  });

  const deleteMut = useMutation({
    mutationFn: (id: number) => apiRequest("DELETE", `/api/admin/compliance-documents/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/compliance-documents"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/audit-logs"] });
      toast({ title: "Beleg gelöscht" });
    },
  });

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-4 p-4 bg-primary/5 border border-primary/10 rounded-xl">
        <FileText className="h-5 w-5 text-primary shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium mb-1">Compliance-Belege</p>
          <p className="text-xs text-muted-foreground">
            DPAs, Zertifikate, Consent-Tests, Backup-Logs, PenTests, VVTs.
            Jeder Zugriff und jede Änderung wird im Audit-Log protokolliert.
          </p>
        </div>
      </div>

      <Button size="sm" onClick={() => setShowAdd(!showAdd)} className="rounded-lg" data-testid="button-add-document">
        <Plus className="h-4 w-4 mr-1" /> Beleg hinzufügen
      </Button>

      {showAdd && (
        <div className="border border-border rounded-xl p-4 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium">Titel</label>
              <Input
                value={newDoc.title}
                onChange={(e) => setNewDoc({ ...newDoc, title: e.target.value })}
                placeholder="z.B. DPA Replit 2026"
                className="mt-1 text-sm"
                data-testid="input-doc-title"
              />
            </div>
            <div>
              <label className="text-xs font-medium">Typ</label>
              <select
                value={newDoc.type}
                onChange={(e) => setNewDoc({ ...newDoc, type: e.target.value })}
                className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                data-testid="select-doc-type"
              >
                {DOC_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-medium">URL / Link</label>
            <Input
              value={newDoc.url}
              onChange={(e) => setNewDoc({ ...newDoc, url: e.target.value })}
              placeholder="https://..."
              className="mt-1 text-sm"
              data-testid="input-doc-url"
            />
          </div>
          <div>
            <label className="text-xs font-medium">Beschreibung (optional)</label>
            <Textarea
              value={newDoc.description}
              onChange={(e) => setNewDoc({ ...newDoc, description: e.target.value })}
              placeholder="Kurzbeschreibung des Belegs"
              className="mt-1 text-sm"
              rows={2}
              data-testid="input-doc-description"
            />
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              onClick={() => createMut.mutate(newDoc)}
              disabled={createMut.isPending || !newDoc.title}
              data-testid="button-save-document"
            >
              {createMut.isPending ? "..." : "Speichern"}
            </Button>
            <Button size="sm" variant="outline" onClick={() => setShowAdd(false)}>Abbrechen</Button>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground text-sm">Laden...</div>
      ) : docs.length === 0 ? (
        <div className="text-center py-12 border border-dashed border-border rounded-xl">
          <FileText className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
          <p className="text-sm text-muted-foreground">Noch keine Belege vorhanden</p>
          <p className="text-xs text-muted-foreground mt-1">Laden Sie DPAs, Zertifikate und andere Nachweise hoch</p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {docs.map((doc) => (
            <div key={doc.id} className="border border-border rounded-xl p-4 space-y-2" data-testid={`doc-${doc.id}`}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-medium">{doc.title}</p>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">{doc.type}</span>
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-7 w-7"
                  onClick={() => deleteMut.mutate(doc.id)}
                  data-testid={`delete-doc-${doc.id}`}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
              {doc.description && <p className="text-xs text-muted-foreground">{doc.description}</p>}
              {doc.url && (
                <a
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs text-primary hover:underline"
                >
                  <ExternalLink className="h-3 w-3" /> Öffnen
                </a>
              )}
              <p className="text-[10px] text-muted-foreground">
                v{doc.version} · {new Date(doc.createdAt).toLocaleDateString("de-DE")} · {doc.uploadedBy}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
