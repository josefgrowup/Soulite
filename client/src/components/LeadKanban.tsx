import { useState, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  Inbox, Phone, PhoneOff, RotateCcw, XCircle, CheckCircle2,
  Mail, Building2, Globe, MessageSquare, GripVertical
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

function LeadCard({ lead, onDragStart }: { lead: ContactSubmission; onDragStart: (e: React.DragEvent, id: number) => void }) {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, lead.id)}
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
            {lead.website && (
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Globe className="h-3 w-3 shrink-0" />
                <span className="truncate">{lead.website}</span>
              </div>
            )}
            {lead.message && (
              <div className="flex items-start gap-1.5 text-xs text-muted-foreground mt-1.5">
                <MessageSquare className="h-3 w-3 shrink-0 mt-0.5" />
                <span className="line-clamp-2">{lead.message}</span>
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

function KanbanColumn({
  column,
  leads,
  onDragStart,
  onDrop,
  dragOver,
  onDragOver,
  onDragLeave,
}: {
  column: typeof COLUMNS[0];
  leads: ContactSubmission[];
  onDragStart: (e: React.DragEvent, id: number) => void;
  onDrop: (e: React.DragEvent, status: LeadStatus) => void;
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
          <LeadCard key={lead.id} lead={lead} onDragStart={onDragStart} />
        ))}
      </div>
    </div>
  );
}

export default function LeadKanban() {
  const { toast } = useToast();
  const [dragOverCol, setDragOverCol] = useState<LeadStatus | null>(null);
  const draggedId = useRef<number | null>(null);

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
          Ziehe Leads per Drag & Drop in die gewünschte Spalte.
        </p>
        <p className="text-sm text-muted-foreground">
          {contacts?.length || 0} Leads gesamt
        </p>
      </div>

      <div
        className="flex gap-3 overflow-x-auto pb-4 -mx-2 px-2"
        onDragEnd={(e) => {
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
            dragOver={dragOverCol === col.key}
            onDragOver={(e) => handleDragOver(e, col.key)}
            onDragLeave={() => setDragOverCol(null)}
          />
        ))}
      </div>
    </div>
  );
}
