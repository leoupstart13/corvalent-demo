import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function DemoFooter() {
  return (
    <footer className="border-t border-border bg-surface px-6 py-5">
      <div className="container flex items-center justify-between">
        <span className="text-sm text-muted-foreground">
          © 2026 Corvalent Corporation
        </span>
        <Link
          href="/"
          className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="size-4" strokeWidth={1.5} />
          Back to Overview
        </Link>
      </div>
    </footer>
  );
}
