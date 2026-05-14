import {
  MessageCircle,
  UserCheck,
  ShieldCheck,
  BarChart3,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: MessageCircle,
    title: "Answers from Your Docs",
    description:
      "Every response is grounded in Corvalent's technical documentation. Source citations show exactly which manual and page number the answer came from.",
  },
  {
    icon: UserCheck,
    title: "Human Escalation — With Context",
    description:
      "When the AI can't answer, it hands off to a support engineer with the full conversation summary attached. The customer never repeats themselves.",
  },
  {
    icon: ShieldCheck,
    title: "Honest When It Doesn't Know",
    description:
      "The system refuses to answer outside its knowledge boundary. No hallucinated specs, no invented pricing. A clean 'I don't know' is always available.",
  },
  {
    icon: BarChart3,
    title: "Analytics That Drive Improvement",
    description:
      "Deflection rate, unanswered topics, and escalation trends surface automatically. Unanswered questions become your next documentation sprint.",
  },
];

export function FeatureGrid() {
  return (
    <section id="features" className="py-16 px-6 bg-muted/50">
      <div className="container">
        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            Four things the demo shows
          </h2>
          <p className="text-muted-foreground max-w-xl">
            Built on Corvalent&apos;s existing documentation. No external data
            sources, no third-party knowledge bases.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} className="rounded-xl border-border shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center size-10 rounded-lg bg-primary/10 shrink-0 mt-0.5">
                      <Icon className="size-5 text-primary" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1.5">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
