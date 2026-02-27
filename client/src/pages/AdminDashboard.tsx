import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AnalyticsPanel from "@/components/AnalyticsPanel";
import LeadKanban from "@/components/LeadKanban";
import TodoList from "@/components/TodoList";
import { LogOut, BarChart3, Kanban, ListTodo, ArrowLeft, Shield } from "lucide-react";
import TomDokumentation from "@/components/TomDokumentation";
import CompliancePanel from "@/components/CompliancePanel";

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
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <a href="/" data-testid="link-back-home">
              <Button size="icon" variant="ghost">
                <ArrowLeft />
              </Button>
            </a>
            <h1 className="text-lg font-semibold">Admin Dashboard</h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground hidden sm:inline">
              {user?.username || "Admin"}
            </span>
            <Button size="sm" variant="outline" onClick={() => { logout(); window.location.href = "/"; }} data-testid="button-logout">
              <LogOut className="h-4 w-4 mr-2" />
              Abmelden
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto px-4 md:px-6 py-8">
        <Tabs defaultValue="leads">
          <TabsList className="mb-8">
            <TabsTrigger value="leads" data-testid="tab-dashboard-leads">
              <Kanban className="h-4 w-4 mr-2" />
              Leads
            </TabsTrigger>
            <TabsTrigger value="todos" data-testid="tab-dashboard-todos">
              <ListTodo className="h-4 w-4 mr-2" />
              Aufgaben
            </TabsTrigger>
            <TabsTrigger value="analytics" data-testid="tab-dashboard-analytics">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="datenschutz" data-testid="tab-dashboard-datenschutz">
              <Shield className="h-4 w-4 mr-2" />
              Datenschutz
            </TabsTrigger>
          </TabsList>
          <TabsContent value="leads">
            <LeadKanban />
          </TabsContent>
          <TabsContent value="todos">
            <TodoList />
          </TabsContent>
          <TabsContent value="analytics">
            <AnalyticsPanel />
          </TabsContent>
          <TabsContent value="datenschutz">
            <div className="space-y-8">
              <CompliancePanel />
              <div className="border-t border-border pt-8">
                <TomDokumentation />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
