import { FileText, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { knowledgeSources, products } from "@/lib/poc-data";

export function KnowledgeSources() {
  const productMap = Object.fromEntries(products.map((p) => [p.id, p]));

  return (
    <Card className="rounded-xl border-border shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-semibold">Knowledge Sources</CardTitle>
        <p className="text-xs text-muted-foreground">
          Every response is grounded in these documents. Nothing else.
        </p>
      </CardHeader>
      <CardContent className="pt-0 space-y-3">
        {knowledgeSources.map((source) => {
          const product = productMap[source.productId];
          return (
            <div
              key={source.id}
              className="flex items-start gap-3 p-3 rounded-lg border border-border bg-muted/30"
            >
              <div className="flex items-center justify-center size-8 rounded-lg bg-primary/10 shrink-0 mt-0.5">
                <FileText className="size-4 text-primary" strokeWidth={1.5} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="text-sm font-medium text-foreground">{source.title}</span>
                  {source.ingested && (
                    <CheckCircle2 className="size-3.5 text-success shrink-0" strokeWidth={1.5} />
                  )}
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="secondary" className="text-xs rounded-full">
                    {product?.category ?? source.productId}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{source.docType}</span>
                  <span className="text-xs text-muted-foreground">·</span>
                  <span className="text-xs text-muted-foreground">{source.pageCount} pages</span>
                  <span className="text-xs text-muted-foreground">·</span>
                  <span className="text-xs text-muted-foreground">
                    Updated {new Date(source.lastUpdated).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                  </span>
                </div>
              </div>
            </div>
          );
        })}

        <p className="text-xs text-muted-foreground pt-1 text-center">
          All documents are reviewed and approved by Corvalent before ingestion.
        </p>
      </CardContent>
    </Card>
  );
}
