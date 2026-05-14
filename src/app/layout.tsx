import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const interSans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Corvalent — AI Technical Support",
    template: "%s | Corvalent AI Support",
  },
  description:
    "AI-powered technical support chatbot grounded in Corvalent product documentation. 74% deflection rate, instant answers, honest escalation.",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Corvalent — AI Technical Support",
    description:
      "74% deflection rate. Under two seconds. Zero hallucinated answers.",
    siteName: "Corvalent AI Support Demo",
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#1A5FAD",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${interSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased">
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
