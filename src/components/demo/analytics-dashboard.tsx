import {
  TrendingUp,
  Clock,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { analytics } from "@/lib/poc-data";

export function AnalyticsDashboard() {
  const { deflectionRate, totalQueries, escalationsThisWeek, avgResponseMs, topUnansweredTopics, weeklyVolume } =
    analytics;

  const deflectionPct = Math.round(deflectionRate * 100);

  return (
    <div className="space-y-6">
      {/* KPI cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="rounded-xl border-border shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Deflection Rate
              </span>
              <div className="flex items-center justify-center size-7 rounded-lg bg-success/10">
                <CheckCircle2 className="size-4 text-success" strokeWidth={1.5} />
              </div>
            </div>
            <div className="text-3xl font-bold text-foreground">{deflectionPct}%</div>
            <div className="mt-2">
              <Progress value={deflectionPct} className="h-1.5" />
            </div>
            <p className="text-xs text-muted-foreground mt-1.5">
              {Math.round(totalQueries * deflectionRate)} of {totalQueries} queries resolved
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-xl border-border shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Avg. Response
              </span>
              <div className="flex items-center justify-center size-7 rounded-lg bg-primary/10">
                <Clock className="size-4 text-primary" strokeWidth={1.5} />
              </div>
            </div>
            <div className="text-3xl font-bold text-foreground">
              {(avgResponseMs / 1000).toFixed(1)}s
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              vs. 4–8h average email support
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-xl border-border shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Escalations
              </span>
              <div className="flex items-center justify-center size-7 rounded-lg bg-warning/10">
                <AlertCircle className="size-4 text-warning" strokeWidth={1.5} />
              </div>
            </div>
            <div className="text-3xl font-bold text-foreground">{escalationsThisWeek}</div>
            <p className="text-xs text-muted-foreground mt-2">this week, all with full context</p>
          </CardContent>
        </Card>

        <Card className="rounded-xl border-border shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Total Queries
              </span>
              <div className="flex items-center justify-center size-7 rounded-lg bg-primary/10">
                <TrendingUp className="size-4 text-primary" strokeWidth={1.5} />
              </div>
            </div>
            <div className="text-3xl font-bold text-foreground">{totalQueries}</div>
            <p className="text-xs text-muted-foreground mt-2">in the last 7 days</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {/* Weekly volume chart */}
        <Card className="rounded-xl border-border shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Weekly Volume</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-end gap-2 h-28">
              {weeklyVolume.map((day) => {
                const maxQueries = Math.max(...weeklyVolume.map((d) => d.queries));
                const queryHeight = Math.round((day.queries / maxQueries) * 100);
                return (
                  <div key={day.day} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full flex flex-col justify-end h-20 gap-0.5">
                      <div
                        className="w-full rounded-t bg-primary/20 transition-all"
                        style={{ height: `${queryHeight}%` }}
                      />
                      {day.escalations > 0 && (
                        <div className="w-full h-1.5 rounded-t bg-accent" />
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground">{day.day}</span>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center gap-4 mt-3">
              <div className="flex items-center gap-1.5">
                <div className="size-2.5 rounded-sm bg-primary/20" />
                <span className="text-xs text-muted-foreground">Queries</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="size-2.5 rounded-sm bg-accent" />
                <span className="text-xs text-muted-foreground">Escalations</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Top unanswered topics */}
        <Card className="rounded-xl border-border shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Top Unanswered Topics</CardTitle>
            <p className="text-xs text-muted-foreground">Documentation gaps to address next</p>
          </CardHeader>
          <CardContent className="pt-0 space-y-2.5">
            {topUnansweredTopics.map((topic, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-xs font-mono text-muted-foreground/60 mt-0.5 w-4 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm text-foreground leading-snug">{topic}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
