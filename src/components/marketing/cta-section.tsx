import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="py-16 px-6 bg-primary">
      <div className="container max-w-3xl text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
          See it in action
        </h2>
        <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
          Walk through the chatbot as a customer, then switch to the admin view
          to see the analytics and knowledge sources. Takes about 8 minutes.
        </p>
        <Button
          asChild
          size="lg"
          variant="secondary"
          className="bg-white text-primary hover:bg-white/90 rounded-lg gap-2 font-semibold"
        >
          <Link href="/corvalent-demo">
            Open the Demo
            <ArrowRight className="size-4" strokeWidth={1.5} />
          </Link>
        </Button>
      </div>
    </section>
  );
}
