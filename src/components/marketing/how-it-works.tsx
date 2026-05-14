const steps = [
  {
    number: "01",
    title: "Customer asks a technical question",
    description:
      "Via the chat widget on the Corvalent website. Any product question, any time.",
  },
  {
    number: "02",
    title: "AI searches your documentation",
    description:
      "The assistant searches Corvalent's ingested technical manuals and returns the answer with a source citation.",
  },
  {
    number: "03",
    title: "If it can't answer, it says so",
    description:
      "Low-confidence or out-of-scope questions trigger an honest fallback and an offer to escalate — no invented answers.",
  },
  {
    number: "04",
    title: "Escalations arrive with full context",
    description:
      "When a customer escalates, the support engineer sees the entire conversation summary. Resolution starts at step three, not step one.",
  },
];

export function HowItWorks() {
  return (
    <section id="overview" className="py-16 px-6">
      <div className="container max-w-3xl">
        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            What it does
          </h2>
          <p className="text-muted-foreground">
            Four steps. No external integrations required for the pilot.
          </p>
        </div>

        <ol className="relative space-y-8 before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-px before:bg-border">
          {steps.map((step) => (
            <li key={step.number} className="flex gap-6 relative">
              <div className="flex items-center justify-center size-10 rounded-full bg-primary text-primary-foreground text-sm font-bold shrink-0 relative z-10">
                {step.number}
              </div>
              <div className="pt-1.5">
                <h3 className="font-semibold text-foreground mb-1">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
