import { Clock, User, CheckCircle2, Circle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { escalationTickets } from "@/lib/poc-data";
import { cn } from "@/lib/utils";

function StatusBadge({ status }: { status: "open" | "assigned" | "resolved" }) {
  const map = {
    open: { label: "Open", icon: Circle, class: "bg-warning/10 text-warning border-warning/20" },
    assigned: { label: "Assigned", icon: User, class: "bg-primary/10 text-primary border-primary/20" },
    resolved: { label: "Resolved", icon: CheckCircle2, class: "bg-success/10 text-success border-success/20" },
  };
  const { label, icon: Icon, class: cls } = map[status];
  return (
    <Badge variant="outline" className={cn("text-xs rounded-full gap-1", cls)}>
      <Icon className="size-2.5" strokeWidth={2} />
      {label}
    </Badge>
  );
}

function PriorityDot({ priority }: { priority: "low" | "medium" | "high" }) {
  const color = { low: "bg-success", medium: "bg-warning", high: "bg-destructive" }[priority];
  return <div className={cn("size-1.5 rounded-full shrink-0 mt-1.5", color)} />;
}

export function EscalationTickets() {
  return (
    <Card className="rounded-xl border-border shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-semibold">Recent Escalations</CardTitle>
        <p className="text-xs text-muted-foreground">
          Each ticket includes the full AI conversation summary.
        </p>
      </CardHeader>
      <CardContent className="pt-0 space-y-3">
        {escalationTickets.map((ticket) => (
          <div
            key={ticket.id}
            className="p-3 rounded-lg border border-border bg-muted/20 space-y-2"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2 min-w-0">
                <PriorityDot priority={ticket.priority} />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-0.5">
                    <span className="font-mono text-xs text-muted-foreground">{ticket.id}</span>
                    <span className="text-sm font-medium text-foreground truncate">
                      {ticket.summary}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">{ticket.product}</span>
                </div>
              </div>
              <StatusBadge status={ticket.status} />
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed pl-4">
              {ticket.conversationSummary}
            </p>

            <div className="flex items-center gap-4 pl-4">
              {ticket.assignedTo && (
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <User className="size-3" strokeWidth={1.5} />
                  {ticket.assignedTo}
                </div>
              )}
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="size-3" strokeWidth={1.5} />
                {new Date(ticket.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
