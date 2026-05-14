"use client";

import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MarketingHeader() {
  return (
    <header className="border-b border-border bg-surface px-6 py-4 sticky top-0 z-50">
      <div className="container flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <Image
            src="/client-logo.png"
            alt="Corvalent"
            width={160}
            height={36}
            className="h-8 w-auto"
            priority
          />
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="#overview"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Overview
          </Link>
          <Link
            href="#features"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Features
          </Link>
          <Link
            href="https://corvalent.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            corvalent.com
            <ExternalLink className="size-3" strokeWidth={1.5} />
          </Link>
        </nav>

        <Button asChild size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg">
          <Link href="/corvalent-demo">Try the Demo</Link>
        </Button>
      </div>
    </header>
  );
}
