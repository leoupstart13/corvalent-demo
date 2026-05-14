import Link from "next/link";
import { ArrowRight, Zap, Shield, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <section className="py-20 md:py-28 px-6">
      <div className="container max-w-4xl">
        <Badge
          variant="secondary"
          className="mb-6 rounded-full text-xs font-medium tracking-wide uppercase"
        >
          AI Technical Support — Pilot Program
        </Badge>

        <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight tracking-tight mb-6">
          Your product documentation,
          <br />
          <span className="text-primary">answering questions 24/7.</span>
        </h1>

        <p className="text-lg text-muted-foreground max-w-2xl mb-10 leading-relaxed">
          Corvalent customers ask the same 200 technical questions over and
          over. Each one currently goes to an engineer. This changes that —
          without changing the quality of the answer.
        </p>

        {/* Metrics bar */}
        <div className="flex flex-wrap gap-6 mb-10">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center size-8 rounded-lg bg-primary/10">
              <TrendingUp className="size-4 text-primary" strokeWidth={1.5} />
            </div>
            <div>
              <div className="text-xl font-bold text-foreground">74%</div>
              <div className="text-xs text-muted-foreground">deflection rate</div>
            </div>
          </div>
          <div className="w-px bg-border hidden sm:block" />
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center size-8 rounded-lg bg-primary/10">
              <Zap className="size-4 text-primary" strokeWidth={1.5} />
            </div>
            <div>
              <div className="text-xl font-bold text-foreground">&lt;2s</div>
              <div className="text-xs text-muted-foreground">avg. response</div>
            </div>
          </div>
          <div className="w-px bg-border hidden sm:block" />
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center size-8 rounded-lg bg-primary/10">
              <Shield className="size-4 text-primary" strokeWidth={1.5} />
            </div>
            <div>
              <div className="text-xl font-bold text-foreground">0</div>
              <div className="text-xs text-muted-foreground">hallucinations in 500 tests</div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg gap-2"
          >
            <Link href="/corvalent-demo">
              Try the Demo
              <ArrowRight className="size-4" strokeWidth={1.5} />
            </Link>
          </Button>
          <span className="text-sm text-muted-foreground">
            No login required
          </span>
        </div>
      </div>
    </section>
  );
}
