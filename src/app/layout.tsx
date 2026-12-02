import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
  display: "swap",
});

const splineMono = Spline_Sans_Mono({
  variable: "--font-spline-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteDescription =
  "Reportajes y notas independientes sobre inteligencia artificial, desarrollo de software y las herramientas que están cambiando el oficio.";

export const metadata: Metadata = {
  title: {
    default: "Bitácora Digital — IA, desarrollo y cultura tecnológica",
    template: "%s · Bitácora Digital",
  },
  description: siteDescription,
  applicationName: "Bitácora Digital",
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: "Bitácora Digital",
    title: "Bitácora Digital — IA, desarrollo y cultura tecnológica",
    description: siteDescription,
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1f2ec" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0f12" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${schibsted.variable} ${splineMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper text-ink">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
