import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  Plus, Trash2, Check, Circle, Flag, Loader2
} from "lucide-react";
import type { Todo } from "@shared/schema";

const PRIORITY_CONFIG = {
  hoch: { label: "Hoch", color: "bg-red-500/15 text-red-400 border-red-500/30" },
  normal: { label: "Normal", color: "bg-blue-500/15 text-blue-400 border-blue-500/30" },
  niedrig: { label: "Niedrig", color: "bg-slate-500/15 text-slate-400 border-slate-500/30" },
} as const;

export default function TodoList() {
  const { toast } = useToast();
  const [newTitle, setNewTitle] = useState("");
  const [newPriority, setNewPriority] = useState<string>("normal");

  const { data: todos, isLoading } = useQuery<Todo[]>({
    queryKey: ["/api/admin/todos"],
  });

  const createTodo = useMutation({
    mutationFn: async (data: { title: string; priority: string }) => {
      await apiRequest("POST", "/api/admin/todos", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/todos"] });
      setNewTitle("");
    },
    onError: () => {
      toast({ title: "Fehler", description: "Aufgabe konnte nicht erstellt werden.", variant: "destructive" });
    },
  });

  const toggleTodo = useMutation({
    mutationFn: async ({ id, completed }: { id: number; completed: boolean }) => {
      await apiRequest("PATCH", `/api/admin/todos/${id}`, { completed });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/todos"] });
    },
  });

  const deleteTodo = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/admin/todos/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/todos"] });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    createTodo.mutate({ title: newTitle.trim(), priority: newPriority });
  };

  if (isLoading) {
    return (
      <div className="space-y-3 max-w-2xl">
        <Skeleton className="h-12 rounded-xl" />
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-14 rounded-xl" />
        ))}
      </div>
    );
  }

  const activeTodos = (todos || []).filter((t) => !t.completed);
  const completedTodos = (todos || []).filter((t) => t.completed);

  return (
    <div className="max-w-2xl space-y-6">
      <form onSubmit={handleSubmit} className="flex gap-2" data-testid="form-new-todo">
        <Input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Neue Aufgabe hinzufügen…"
          className="flex-1"
          disabled={createTodo.isPending}
          data-testid="input-todo-title"
        />
        <div className="flex border border-border rounded-md overflow-hidden shrink-0">
          {(["hoch", "normal", "niedrig"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setNewPriority(p)}
              className={`px-2.5 py-1.5 text-xs font-medium transition-colors ${
                newPriority === p
                  ? "bg-primary text-primary-foreground"
                  : "bg-background text-muted-foreground hover:bg-muted"
              }`}
              data-testid={`button-priority-${p}`}
            >
              {PRIORITY_CONFIG[p].label}
            </button>
          ))}
        </div>
        <Button type="submit" disabled={createTodo.isPending || !newTitle.trim()} data-testid="button-add-todo">
          {createTodo.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
        </Button>
      </form>

      {activeTodos.length === 0 && completedTodos.length === 0 && (
        <p className="text-sm text-muted-foreground text-center py-8">
          Noch keine Aufgaben. Erstelle deine erste Aufgabe oben.
        </p>
      )}

      {activeTodos.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Offen ({activeTodos.length})
          </p>
          {activeTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={() => toggleTodo.mutate({ id: todo.id, completed: true })}
              onDelete={() => deleteTodo.mutate(todo.id)}
            />
          ))}
        </div>
      )}

      {completedTodos.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Erledigt ({completedTodos.length})
          </p>
          {completedTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={() => toggleTodo.mutate({ id: todo.id, completed: false })}
              onDelete={() => deleteTodo.mutate(todo.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function TodoItem({ todo, onToggle, onDelete }: { todo: Todo; onToggle: () => void; onDelete: () => void }) {
  const priorityCfg = PRIORITY_CONFIG[todo.priority as keyof typeof PRIORITY_CONFIG] || PRIORITY_CONFIG.normal;

  return (
    <Card className={`transition-all duration-200 ${todo.completed ? "opacity-60" : ""}`} data-testid={`todo-item-${todo.id}`}>
      <CardContent className="p-3 flex items-center gap-3">
        <button
          onClick={onToggle}
          className={`shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
            todo.completed
              ? "bg-primary border-primary text-primary-foreground"
              : "border-muted-foreground/30 hover:border-primary"
          }`}
          data-testid={`button-toggle-todo-${todo.id}`}
        >
          {todo.completed && <Check className="h-3 w-3" />}
        </button>

        <span className={`flex-1 text-sm ${todo.completed ? "line-through text-muted-foreground" : ""}`}>
          {todo.title}
        </span>

        <Badge variant="outline" className={`text-[10px] px-1.5 py-0 h-4 ${priorityCfg.color}`}>
          <Flag className="h-2.5 w-2.5 mr-0.5" />
          {priorityCfg.label}
        </Badge>

        <button
          onClick={onDelete}
          className="shrink-0 text-muted-foreground/40 hover:text-red-400 transition-colors"
          data-testid={`button-delete-todo-${todo.id}`}
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </CardContent>
    </Card>
  );
}
