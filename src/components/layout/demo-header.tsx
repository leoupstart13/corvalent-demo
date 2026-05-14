"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type DemoView = "customer" | "admin";

type DemoHeaderProps = {
  activeView: DemoView;
  onViewChange: (view: DemoView) => void;
};

export function DemoHeader({ activeView, onViewChange }: DemoHeaderProps) {
  return (
    <header className="border-b border-border bg-surface px-6 py-4 sticky top-0 z-50">
      <div className="container flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center">
          <Image
            src="/client-logo.png"
            alt="Corvalent"
            width={140}
            height={32}
            className="h-7 w-auto"
            priority
          />
        </Link>

        {/* Role toggle */}
        <div className="flex items-center rounded-lg border border-border p-1 bg-muted">
          <button
            onClick={() => onViewChange("customer")}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
              activeView === "customer"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Customer View
          </button>
          <button
            onClick={() => onViewChange("admin")}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
              activeView === "admin"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Admin View
          </button>
        </div>

        <Link
          href="/"
          className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="size-4" strokeWidth={1.5} />
          Back to Overview
        </Link>
      </div>
    </header>
  );
}
