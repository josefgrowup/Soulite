import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { Eye, Users, MousePointer, Smartphone, Monitor, Tablet, Brain, Loader2, TrendingUp, Calendar, CalendarDays } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

function StatCard({ title, value, icon: Icon, sub }: { title: string; value: string | number; icon: any; sub?: string }) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-center justify-between gap-2 mb-3">
          <p className="text-sm text-muted-foreground">{title}</p>
          <Icon className="h-4 w-4 text-muted-foreground" />
        </div>
        <p className="text-2xl font-bold">{value}</p>
        {sub && <p className="text-xs text-muted-foreground mt-1">{sub}</p>}
      </CardContent>
    </Card>
  );
}

function OverviewTab() {
  const { data: stats, isLoading } = useQuery({ queryKey: ["/api/analytics/stats"] });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-xl" />
          ))}
        </div>
        <Skeleton className="h-72 rounded-xl" />
      </div>
    );
  }

  const s = stats as any;
  if (!s) return <p className="text-muted-foreground text-sm">Noch keine Daten vorhanden.</p>;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard title="Views heute" value={s.views?.today || 0} icon={Eye} />
        <StatCard title="Views Woche" value={s.views?.week || 0} icon={Calendar} />
        <StatCard title="Views Monat" value={s.views?.month || 0} icon={CalendarDays} />
        <StatCard title="Besucher heute" value={s.visitors?.today || 0} icon={Users} />
        <StatCard title="Besucher Woche" value={s.visitors?.week || 0} icon={Users} />
        <StatCard title="Besucher Monat" value={s.visitors?.month || 0} icon={Users} />
      </div>

      {s.trend && s.trend.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              30-Tage-Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={s.trend}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} className="text-muted-foreground" />
                  <YAxis tick={{ fontSize: 11 }} className="text-muted-foreground" />
                  <Tooltip
                    contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "13px" }}
                  />
                  <Area type="monotone" dataKey="views" stroke="hsl(var(--primary))" fill="hsl(var(--primary) / 0.15)" strokeWidth={2} />
                  <Area type="monotone" dataKey="visitors" stroke="hsl(var(--chart-2))" fill="hsl(var(--chart-2) / 0.1)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {s.topPages && s.topPages.length > 0 && (
          <Card>
            <CardHeader><CardTitle className="text-base">Top-Seiten</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-2">
                {(s.topPages as any[]).map((p: any, i: number) => (
                  <div key={i} className="flex items-center justify-between gap-2 text-sm">
                    <span className="truncate text-muted-foreground">{p.page || "/"}</span>
                    <span className="font-medium shrink-0">{p.count}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {s.devices && s.devices.length > 0 && (
          <Card>
            <CardHeader><CardTitle className="text-base">Geräte-Verteilung</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-3">
                {(s.devices as any[]).map((d: any, i: number) => {
                  const total = (s.devices as any[]).reduce((acc: number, x: any) => acc + Number(x.count), 0);
                  const pct = total > 0 ? Math.round((Number(d.count) / total) * 100) : 0;
                  const DevIcon = d.deviceType === "mobile" ? Smartphone : d.deviceType === "tablet" ? Tablet : Monitor;
                  return (
                    <div key={i} className="flex items-center gap-3">
                      <DevIcon className="h-4 w-4 text-muted-foreground shrink-0" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2 text-sm mb-1">
                          <span className="capitalize">{d.deviceType}</span>
                          <span className="text-muted-foreground">{pct}%</span>
                        </div>
                        <div className="h-1.5 bg-muted rounded-full">
                          <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

function AdvancedTab() {
  const { data: stats, isLoading } = useQuery({ queryKey: ["/api/analytics/advanced"] });
  const [aiResult, setAiResult] = useState<string | null>(null);

  const aiMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", "/api/analytics/ai-analysis");
      return res.json();
    },
    onSuccess: (data: any) => setAiResult(data.analysis),
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-40 rounded-xl" />
        ))}
      </div>
    );
  }

  const s = stats as any;
  if (!s) return <p className="text-muted-foreground text-sm">Noch keine erweiterten Daten vorhanden.</p>;

  const scrollData = processScrollData(s.scroll || []);
  const sessionData = processSessionData(s.sessionEvents || []);
  const funnelData = processFunnelData(s.funnelEvents || []);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <CardTitle className="text-base flex items-center gap-2">
              <Brain className="h-4 w-4" />
              KI-Analyse
            </CardTitle>
            <Button
              size="sm"
              onClick={() => aiMutation.mutate()}
              disabled={aiMutation.isPending}
              data-testid="button-ai-analysis"
            >
              {aiMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Brain className="mr-2 h-4 w-4" />}
              Analyse starten
            </Button>
          </div>
        </CardHeader>
        {aiResult && (
          <CardContent>
            <div className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-wrap">{aiResult}</div>
          </CardContent>
        )}
        {aiMutation.isError && (
          <CardContent>
            <p className="text-sm text-destructive">Fehler bei der Analyse. Bitte versuche es erneut.</p>
          </CardContent>
        )}
      </Card>

      {scrollData.length > 0 && (
        <Card>
          <CardHeader><CardTitle className="text-base">Scroll-Analyse</CardTitle></CardHeader>
          <CardContent>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={scrollData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="depth" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "13px" }} />
                  <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      )}

      {funnelData.length > 0 && (
        <Card>
          <CardHeader><CardTitle className="text-base">Conversion Funnel</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {funnelData.map((step, i) => {
                const maxCount = funnelData[0]?.count || 1;
                const pct = Math.round((step.count / maxCount) * 100);
                return (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{step.step}</span>
                      <span className="text-muted-foreground">{step.count} ({pct}%)</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full">
                      <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardHeader><CardTitle className="text-base">Session-Daten</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Durchschn. Verweildauer</span>
                <span className="font-medium">{sessionData.avgDuration}s</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Durchschn. Scroll-Tiefe</span>
                <span className="font-medium">{sessionData.avgScroll}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Bounce-Rate</span>
                <span className="font-medium">{sessionData.bounceRate}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Wiederkehrende Besucher</span>
                <span className="font-medium">{sessionData.returningPct}%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {s.rageClicks && s.rageClicks.length > 0 && (
          <Card>
            <CardHeader><CardTitle className="text-base flex items-center gap-2">
              <MousePointer className="h-4 w-4" />
              Rage Clicks
            </CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-2">
                {(s.rageClicks as any[]).slice(0, 5).map((r: any, i: number) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="truncate text-muted-foreground">{(r.data as any)?.element || "unknown"}</span>
                    <span className="font-medium shrink-0">{r.count}x</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {s.sectionViews && s.sectionViews.length > 0 && (
          <Card>
            <CardHeader><CardTitle className="text-base">Sektions-Analyse</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-2">
                {(s.sectionViews as any[]).map((sv: any, i: number) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{(sv.data as any)?.section || "unknown"}</span>
                    <span className="font-medium">{sv.count} Views</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {s.formEvents && s.formEvents.length > 0 && (
          <Card>
            <CardHeader><CardTitle className="text-base">Formular-Analytics</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-2">
                {(s.formEvents as any[]).map((fe: any, i: number) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{(fe.data as any)?.action || fe.eventType}</span>
                    <span className="font-medium">{fe.count}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

function processScrollData(events: any[]): { depth: string; count: number }[] {
  const counts: Record<string, number> = {};
  events.forEach((e) => {
    const depth = (e.data as any)?.depth;
    if (depth != null) {
      const key = `${depth}%`;
      counts[key] = (counts[key] || 0) + 1;
    }
  });
  return Object.entries(counts).map(([depth, count]) => ({ depth, count })).sort((a, b) => parseInt(a.depth) - parseInt(b.depth));
}

function processSessionData(events: any[]): { avgDuration: number; avgScroll: number; bounceRate: number; returningPct: number } {
  if (events.length === 0) return { avgDuration: 0, avgScroll: 0, bounceRate: 0, returningPct: 0 };
  let totalDur = 0, totalScroll = 0, bounces = 0, returning = 0;
  events.forEach((e) => {
    const d = e.data as any;
    totalDur += (d?.totalTime || 0) / 1000;
    totalScroll += d?.maxScroll || 0;
    if ((d?.maxScroll || 0) <= 10 && (d?.totalTime || 0) < 10000) bounces++;
    if (d?.returning) returning++;
  });
  const n = events.length;
  return {
    avgDuration: Math.round(totalDur / n),
    avgScroll: Math.round(totalScroll / n),
    bounceRate: Math.round((bounces / n) * 100),
    returningPct: Math.round((returning / n) * 100),
  };
}

function processFunnelData(events: any[]): { step: string; count: number }[] {
  const steps: Record<string, number> = {};
  const order = ["page_view", "content_read", "offer_viewed", "form_start", "conversion"];
  const labels: Record<string, string> = {
    page_view: "Seitenaufruf",
    content_read: "Inhalt gelesen",
    offer_viewed: "Angebot angesehen",
    form_start: "Formular gestartet",
    conversion: "Konversion",
  };
  events.forEach((e) => {
    const step = (e.data as any)?.step;
    if (step) steps[step] = (steps[step] || 0) + Number(e.count);
  });
  return order.filter((s) => steps[s]).map((s) => ({ step: labels[s] || s, count: steps[s] }));
}

export default function AnalyticsPanel() {
  return (
    <div className="max-w-5xl mx-auto" data-testid="analytics-panel">
      <Tabs defaultValue="overview">
        <TabsList className="mb-6">
          <TabsTrigger value="overview" data-testid="tab-overview">Übersicht</TabsTrigger>
          <TabsTrigger value="advanced" data-testid="tab-advanced">Erweitert</TabsTrigger>
        </TabsList>
        <TabsContent value="overview"><OverviewTab /></TabsContent>
        <TabsContent value="advanced"><AdvancedTab /></TabsContent>
      </Tabs>
    </div>
  );
}
