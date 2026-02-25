import { useState, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  Inbox, Phone, PhoneOff, RotateCcw, XCircle, CheckCircle2,
  Mail, Building2, Globe, MessageSquare, GripVertical,
  Trash2, X, StickyNote, Save, Loader2
} from "lucide-react";
import type { ContactSubmission, LeadStatus } from "@shared/schema";

const COLUMNS: { key: LeadStatus; label: string; icon: any; color: string }[] = [
  { key: "neu", label: "Neu", icon: Inbox, color: "bg-blue-500/15 text-blue-400 border-blue-500/30" },
  { key: "kontaktiert", label: "Kontaktiert", icon: Phone, color: "bg-amber-500/15 text-amber-400 border-amber-500/30" },
  { key: "nicht_erreicht", label: "Nicht erreicht", icon: PhoneOff, color: "bg-orange-500/15 text-orange-400 border-orange-500/30" },
  { key: "wiedervorlage", label: "Wiedervorlage", icon: RotateCcw, color: "bg-purple-500/15 text-purple-400 border-purple-500/30" },
  { key: "abgelehnt", label: "Abgelehnt", icon: XCircle, color: "bg-red-500/15 text-red-400 border-red-500/30" },
  { key: "erfolgreich", label: "Erfolgreich", icon: CheckCircle2, color: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" },
];

function LeadCard({ lead, onDragStart, onClick }: { lead: ContactSubmission; onDragStart: (e: React.DragEvent, id: number) => void; onClick: () => void }) {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, lead.id)}
      onClick={onClick}
      className="cursor-grab active:cursor-grabbing"
      data-testid={`lead-card-${lead.id}`}
    >
      <Card className="border border-border hover:border-primary/30 transition-all duration-200 hover:shadow-md">
        <CardContent className="p-3.5">
          <div className="flex items-start gap-2 mb-2">
            <GripVertical className="h-4 w-4 text-muted-foreground/40 mt-0.5 shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-sm truncate">{lead.name}</p>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5">
                <Mail className="h-3 w-3 shrink-0" />
                <span className="truncate">{lead.email}</span>
              </div>
            </div>
            {lead.notes && (
              <StickyNote className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
            )}
          </div>

          <div className="space-y-1 ml-6">
            {lead.company && (
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Building2 className="h-3 w-3 shrink-0" />
                <span className="truncate">{lead.company}</span>
              </div>
            )}
            {lead.phone && (
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Phone className="h-3 w-3 shrink-0" />
                <span>{lead.phone}</span>
              </div>
            )}
          </div>

          <p className="text-[10px] text-muted-foreground/60 mt-2 ml-6">
            {new Date(lead.createdAt).toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "2-digit" })}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function LeadDetailModal({ lead, onClose }: { lead: ContactSubmission; onClose: () => void }) {
  const { toast } = useToast();
  const [notes, setNotes] = useState(lead.notes || "");
  const [confirmDelete, setConfirmDelete] = useState(false);

  const currentCol = COLUMNS.find((c) => c.key === (lead.status || "neu"));

  const saveNotes = useMutation({
    mutationFn: async () => {
      await apiRequest("PATCH", `/api/admin/contacts/${lead.id}/notes`, { notes });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/contacts"] });
      toast({ title: "Notizen gespeichert" });
    },
    onError: () => {
      toast({ title: "Fehler", description: "Notizen konnten nicht gespeichert werden.", variant: "destructive" });
    },
  });

  const deleteLead = useMutation({
    mutationFn: async () => {
      await apiRequest("DELETE", `/api/admin/contacts/${lead.id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/contacts"] });
      onClose();
      toast({ title: "Lead gelöscht" });
    },
    onError: () => {
      toast({ title: "Fehler", description: "Lead konnte nicht gelöscht werden.", variant: "destructive" });
    },
  });

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="relative bg-card border border-border rounded-2xl shadow-2xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto" data-testid={`lead-detail-${lead.id}`}>
        <div className="sticky top-0 bg-card border-b border-border rounded-t-2xl p-5 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <h3 className="text-lg font-bold">{lead.name}</h3>
            {currentCol && (
              <Badge variant="outline" className={`text-xs ${currentCol.color}`}>
                {currentCol.label}
              </Badge>
            )}
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors" data-testid="button-close-lead-detail">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">E-Mail</p>
              <a href={`mailto:${lead.email}`} className="text-sm text-primary hover:underline flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5" />
                {lead.email}
              </a>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Telefon</p>
              <a href={`tel:${lead.phone}`} className="text-sm text-primary hover:underline flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5" />
                {lead.phone}
              </a>
            </div>
            {lead.company && (
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Firma</p>
                <p className="text-sm flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 text-muted-foreground" />
                  {lead.company}
                </p>
              </div>
            )}
            {lead.website && (
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Website</p>
                <a href={lead.website.startsWith("http") ? lead.website : `https://${lead.website}`} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5" />
                  {lead.website}
                </a>
              </div>
            )}
            {lead.usage && (
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Nutzung</p>
                <p className="text-sm">{lead.usage}</p>
              </div>
            )}
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Eingegangen</p>
              <p className="text-sm">
                {new Date(lead.createdAt).toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>
          </div>

          {lead.message && (
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold flex items-center gap-1.5">
                <MessageSquare className="h-3.5 w-3.5" />
                Nachricht
              </p>
              <div className="bg-muted/50 rounded-xl p-4 text-sm whitespace-pre-wrap">{lead.message}</div>
            </div>
          )}

          <div className="space-y-2">
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold flex items-center gap-1.5">
              <StickyNote className="h-3.5 w-3.5" />
              Notizen
            </p>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Notizen zu diesem Lead hinzufügen..."
              className="min-h-[100px] rounded-xl"
              data-testid="textarea-lead-notes"
            />
            <Button
              size="sm"
              onClick={() => saveNotes.mutate()}
              disabled={saveNotes.isPending || notes === (lead.notes || "")}
              data-testid="button-save-notes"
            >
              {saveNotes.isPending ? <Loader2 className="h-3.5 w-3.5 mr-1.5 animate-spin" /> : <Save className="h-3.5 w-3.5 mr-1.5" />}
              Notizen speichern
            </Button>
          </div>

          <div className="pt-3 border-t border-border">
            {!confirmDelete ? (
              <Button
                variant="outline"
                size="sm"
                className="text-red-400 border-red-500/30 hover:bg-red-500/10 hover:text-red-400"
                onClick={() => setConfirmDelete(true)}
                data-testid="button-delete-lead"
              >
                <Trash2 className="h-3.5 w-3.5 mr-1.5" />
                Lead löschen
              </Button>
            ) : (
              <div className="flex items-center gap-2">
                <p className="text-sm text-red-400">Wirklich löschen?</p>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => deleteLead.mutate()}
                  disabled={deleteLead.isPending}
                  data-testid="button-confirm-delete-lead"
                >
                  {deleteLead.isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Ja, löschen"}
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setConfirmDelete(false)}>
                  Abbrechen
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function KanbanColumn({
  column,
  leads,
  onDragStart,
  onDrop,
  onLeadClick,
  dragOver,
  onDragOver,
  onDragLeave,
}: {
  column: typeof COLUMNS[0];
  leads: ContactSubmission[];
  onDragStart: (e: React.DragEvent, id: number) => void;
  onDrop: (e: React.DragEvent, status: LeadStatus) => void;
  onLeadClick: (lead: ContactSubmission) => void;
  dragOver: boolean;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: () => void;
}) {
  const Icon = column.icon;

  return (
    <div
      className={`flex flex-col min-w-[260px] max-w-[300px] flex-1 rounded-xl border transition-all duration-200 ${
        dragOver ? "border-primary bg-primary/5 shadow-lg shadow-primary/10" : "border-border bg-muted/20"
      }`}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={(e) => onDrop(e, column.key)}
      data-testid={`kanban-column-${column.key}`}
    >
      <div className="p-3 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`p-1.5 rounded-lg ${column.color}`}>
              <Icon className="h-3.5 w-3.5" />
            </div>
            <span className="text-sm font-semibold">{column.label}</span>
          </div>
          <Badge variant="secondary" className="text-xs px-1.5 py-0 h-5 min-w-[20px] justify-center">
            {leads.length}
          </Badge>
        </div>
      </div>

      <div className="p-2 flex-1 space-y-2 overflow-y-auto max-h-[calc(100vh-280px)] min-h-[100px]">
        {leads.length === 0 && (
          <p className="text-xs text-muted-foreground/50 text-center py-6">
            Hierher ziehen
          </p>
        )}
        {leads.map((lead) => (
          <LeadCard key={lead.id} lead={lead} onDragStart={onDragStart} onClick={() => onLeadClick(lead)} />
        ))}
      </div>
    </div>
  );
}

export default function LeadKanban() {
  const { toast } = useToast();
  const [dragOverCol, setDragOverCol] = useState<LeadStatus | null>(null);
  const [selectedLead, setSelectedLead] = useState<ContactSubmission | null>(null);
  const draggedId = useRef<number | null>(null);
  const isDragging = useRef(false);

  const { data: contacts, isLoading } = useQuery<ContactSubmission[]>({
    queryKey: ["/api/admin/contacts"],
  });

  const updateStatus = useMutation({
    mutationFn: async ({ id, status }: { id: number; status: LeadStatus }) => {
      await apiRequest("PATCH", `/api/admin/contacts/${id}/status`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/contacts"] });
    },
    onError: () => {
      toast({ title: "Fehler", description: "Status konnte nicht aktualisiert werden.", variant: "destructive" });
    },
  });

  const handleDragStart = (e: React.DragEvent, id: number) => {
    isDragging.current = true;
    draggedId.current = id;
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", String(id));
    if (e.currentTarget instanceof HTMLElement) {
      e.currentTarget.style.opacity = "0.5";
    }
  };

  const handleDragOver = (e: React.DragEvent, status: LeadStatus) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOverCol(status);
  };

  const handleDrop = (e: React.DragEvent, status: LeadStatus) => {
    e.preventDefault();
    setDragOverCol(null);
    const id = draggedId.current;
    if (id === null) return;

    const lead = contacts?.find((c) => c.id === id);
    if (lead && lead.status !== status) {
      updateStatus.mutate({ id, status });
    }
    draggedId.current = null;
  };

  const handleLeadClick = (lead: ContactSubmission) => {
    if (!isDragging.current) {
      const freshLead = contacts?.find((c) => c.id === lead.id) || lead;
      setSelectedLead(freshLead);
    }
  };

  if (isLoading) {
    return (
      <div className="flex gap-4 overflow-x-auto pb-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="min-w-[260px] flex-1">
            <Skeleton className="h-12 rounded-t-xl" />
            <Skeleton className="h-48 rounded-b-xl mt-0.5" />
          </div>
        ))}
      </div>
    );
  }

  const grouped = COLUMNS.map((col) => ({
    ...col,
    leads: (contacts || []).filter((c) => (c.status || "neu") === col.key),
  }));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Ziehe Leads per Drag & Drop oder klicke für Details & Notizen.
        </p>
        <p className="text-sm text-muted-foreground">
          {contacts?.length || 0} Leads gesamt
        </p>
      </div>

      <div
        className="flex gap-3 overflow-x-auto pb-4 -mx-2 px-2"
        onDragEnd={(e) => {
          isDragging.current = false;
          setDragOverCol(null);
          if (e.currentTarget instanceof HTMLElement) {
            const cards = e.currentTarget.querySelectorAll("[draggable]");
            cards.forEach((card) => {
              (card as HTMLElement).style.opacity = "1";
            });
          }
        }}
      >
        {grouped.map((col) => (
          <KanbanColumn
            key={col.key}
            column={col}
            leads={col.leads}
            onDragStart={handleDragStart}
            onDrop={handleDrop}
            onLeadClick={handleLeadClick}
            dragOver={dragOverCol === col.key}
            onDragOver={(e) => handleDragOver(e, col.key)}
            onDragLeave={() => setDragOverCol(null)}
          />
        ))}
      </div>

      {selectedLead && (
        <LeadDetailModal
          lead={selectedLead}
          onClose={() => setSelectedLead(null)}
        />
      )}
    </div>
  );
}
