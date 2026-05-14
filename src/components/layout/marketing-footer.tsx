import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

export function MarketingFooter() {
  return (
    <footer className="border-t border-border bg-surface px-6 py-8">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Image
            src="/client-logo.png"
            alt="Corvalent"
            width={120}
            height={28}
            className="h-7 w-auto opacity-80"
          />
          <span className="text-sm text-muted-foreground">
            © 2026 Corvalent Corporation. All rights reserved.
          </span>
        </div>

        <div className="flex items-center gap-6">
          <Link
            href="/corvalent-demo"
            className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
          >
            Try the Demo →
          </Link>
          <Link
            href="https://corvalent.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            corvalent.com
            <ExternalLink className="size-3" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
