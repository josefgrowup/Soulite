import { useAuth } from "@/hooks/use-auth";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import AnalyticsPanel from "@/components/AnalyticsPanel";
import { LogOut, BarChart3, MessageSquare, ArrowLeft } from "lucide-react";
import type { ContactSubmission } from "@shared/schema";

function ContactSubmissions() {
  const { data: submissions, isLoading } = useQuery<ContactSubmission[]>({
    queryKey: ["/api/admin/contacts"],
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-32 rounded-xl" />
        ))}
      </div>
    );
  }

  if (!submissions || submissions.length === 0) {
    return <p className="text-muted-foreground text-sm">Noch keine Kontaktanfragen.</p>;
  }

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      {submissions.map((s) => (
        <Card key={s.id} data-testid={`contact-submission-${s.id}`}>
          <CardContent className="p-5">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
              <div>
                <p className="font-semibold">{s.name}</p>
                <p className="text-sm text-muted-foreground">{s.email}</p>
              </div>
              <p className="text-xs text-muted-foreground">
                {new Date(s.createdAt).toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>
            <div className="grid sm:grid-cols-3 gap-3 text-sm text-muted-foreground mb-3">
              {s.company && <span>Firma: {s.company}</span>}
              {s.website && <span>Web: {s.website}</span>}
              {s.phone && <span>Tel: {s.phone}</span>}
              {s.usage && <span>Nutzung: {s.usage}</span>}
            </div>
            {s.message && <p className="text-sm bg-muted/50 p-3 rounded-md">{s.message}</p>}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function AdminDashboard() {
  const { user, isLoading, logout } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <Skeleton className="h-12 w-12 rounded-full mx-auto" />
          <Skeleton className="h-4 w-32 mx-auto" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <a href="/" data-testid="link-back-home">
              <Button size="icon" variant="ghost">
                <ArrowLeft />
              </Button>
            </a>
            <h1 className="text-lg font-semibold">Admin Dashboard</h1>
          </div>

          <div className="flex items-center gap-3">
            {user?.profileImageUrl && (
              <img src={user.profileImageUrl} alt="" className="h-8 w-8 rounded-full" />
            )}
            <span className="text-sm text-muted-foreground hidden sm:inline">
              {user?.firstName || user?.email || "Admin"}
            </span>
            <Button size="sm" variant="outline" onClick={() => logout()} data-testid="button-logout">
              <LogOut className="h-4 w-4 mr-2" />
              Abmelden
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 md:px-6 py-8">
        <Tabs defaultValue="analytics">
          <TabsList className="mb-8">
            <TabsTrigger value="analytics" data-testid="tab-dashboard-analytics">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="contacts" data-testid="tab-dashboard-contacts">
              <MessageSquare className="h-4 w-4 mr-2" />
              Kontaktanfragen
            </TabsTrigger>
          </TabsList>
          <TabsContent value="analytics">
            <AnalyticsPanel />
          </TabsContent>
          <TabsContent value="contacts">
            <ContactSubmissions />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
