"use client";

import { useState } from "react";
import Image from "next/image";
import { Monitor, Cpu, Wifi, Globe } from "lucide-react";
import { DemoHeader } from "@/components/layout/demo-header";
import { DemoFooter } from "@/components/layout/demo-footer";
import { ChatWidget } from "@/components/demo/chat-widget";
import { AnalyticsDashboard } from "@/components/demo/analytics-dashboard";
import { KnowledgeSources } from "@/components/demo/knowledge-sources";
import { EscalationTickets } from "@/components/demo/escalation-tickets";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type DemoView = "customer" | "admin";

const productCategories = [
  { icon: Cpu, label: "Embedded Computing", count: 4 },
  { icon: Wifi, label: "Gateways & Edge", count: 3 },
  { icon: Monitor, label: "PLCs & Controllers", count: 6 },
  { icon: Globe, label: "Software Platform", count: 2 },
];

export default function CorvalentDemoPage() {
  const [activeView, setActiveView] = useState<DemoView>("customer");

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <DemoHeader activeView={activeView} onViewChange={setActiveView} />

      <main className="flex-1">
        {activeView === "customer" ? (
          <CustomerView />
        ) : (
          <AdminView />
        )}
      </main>

      <DemoFooter />
    </div>
  );
}

function CustomerView() {
  return (
    <div className="min-h-[calc(100vh-8rem)]">
      {/* Mock Corvalent product page header */}
      <div className="bg-primary text-primary-foreground px-6 py-10">
        <div className="container">
          <Badge className="mb-4 bg-white/20 text-white border-white/20 rounded-full text-xs">
            Industrial Computing Solutions
          </Badge>
          <h1 className="text-2xl md:text-3xl font-bold mb-2">
            Product Support Center
          </h1>
          <p className="text-primary-foreground/80 max-w-xl">
            Get instant answers from Corvalent&apos;s technical documentation.
            Available 24/7 — no hold times, no tickets for routine questions.
          </p>

          <div className="flex flex-wrap gap-6 mt-8">
            {productCategories.map(({ icon: Icon, label, count }) => (
              <div key={label} className="flex items-center gap-2">
                <div className="flex items-center justify-center size-8 rounded-lg bg-white/10">
                  <Icon className="size-4" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-sm font-semibold">{count} products</div>
                  <div className="text-xs text-primary-foreground/70">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Page content + chat widget side by side on desktop */}
      <div className="container py-8">
        <div className="grid lg:grid-cols-[1fr_400px] gap-8 items-start">
          {/* Mock product listing */}
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Popular documentation
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  name: "XT-2000 Industrial Server",
                  category: "Embedded Computing",
                  badge: "Most referenced",
                  badgeColor: "bg-primary/10 text-primary border-primary/20",
                },
                {
                  name: "IoTG-500 IoT Gateway",
                  category: "Gateways & Edge",
                  badge: null,
                  badgeColor: "",
                },
                {
                  name: "PLCLink 9000",
                  category: "PLCs & Controllers",
                  badge: null,
                  badgeColor: "",
                },
                {
                  name: "CorGrid Hub 3.x",
                  category: "Software Platform",
                  badge: "Updated Mar 2026",
                  badgeColor: "bg-success/10 text-success border-success/20",
                },
              ].map((product) => (
                <div
                  key={product.name}
                  className="p-4 rounded-xl border border-border bg-surface hover:border-primary/30 transition-colors cursor-pointer"
                >
                  {product.badge && (
                    <Badge
                      variant="outline"
                      className={`mb-2 text-xs rounded-full ${product.badgeColor}`}
                    >
                      {product.badge}
                    </Badge>
                  )}
                  <div className="font-medium text-sm text-foreground mb-1">
                    {product.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {product.category}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-5 rounded-xl bg-primary/5 border border-primary/15">
              <div className="flex items-start gap-3">
                <Image
                  src="/client-logo.png"
                  alt="Corvalent"
                  width={100}
                  height={24}
                  className="h-6 w-auto mt-0.5 opacity-70"
                />
              </div>
              <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                The AI assistant is grounded exclusively in Corvalent&apos;s official
                product documentation. It will not answer questions outside its
                knowledge base — and it will always tell you when it doesn&apos;t know.
              </p>
            </div>
          </div>

          {/* Chat widget */}
          <div className="sticky top-20">
            <div className="rounded-2xl border border-border shadow-sm bg-surface overflow-hidden h-[580px] flex flex-col">
              <ChatWidget />
            </div>
            <p className="text-xs text-center text-muted-foreground mt-3">
              Try: &ldquo;What is the max operating temperature for the XT-2000?&rdquo;
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminView() {
  return (
    <div className="px-6 py-8">
      <div className="container">
        <div className="border-b border-border pb-5 mb-8">
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-xl font-bold text-foreground">
              Support Analytics
            </h1>
            <Badge variant="secondary" className="text-xs rounded-full">
              Last 7 days
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            AI-handled queries, escalation trends, and documentation gaps.
          </p>
        </div>

        <Tabs defaultValue="analytics" className="space-y-6">
          <TabsList className="rounded-lg">
            <TabsTrigger value="analytics" className="rounded-md text-sm">
              Analytics
            </TabsTrigger>
            <TabsTrigger value="knowledge" className="rounded-md text-sm">
              Knowledge Sources
            </TabsTrigger>
            <TabsTrigger value="escalations" className="rounded-md text-sm">
              Escalations
            </TabsTrigger>
          </TabsList>

          <TabsContent value="analytics">
            <AnalyticsDashboard />
          </TabsContent>

          <TabsContent value="knowledge">
            <KnowledgeSources />
          </TabsContent>

          <TabsContent value="escalations">
            <EscalationTickets />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
