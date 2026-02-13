import type { Metadata } from "next";
import { JetBrains_Mono, Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { LayoutShell } from "@/components/layout-shell";
import { siteConfig } from "@/config/site";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.metadata.defaultTitle,
    template: siteConfig.metadata.titleTemplate,
  },
  description: siteConfig.metadata.description,
  keywords: [
    "AI consultancy services",
    "AI software development",
    "workflow automation services",
    "LLM integration consulting",
    "AI chatbot development",
    "SaaS starter kits",
    "ready to deploy digital products",
    "enterprise AI solutions",
  ],
  authors: [{ name: siteConfig.companyName }],
  creator: siteConfig.companyName,
  publisher: siteConfig.companyName,
  category: "Technology",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: siteConfig.branding.faviconPath, type: "image/svg+xml" },
      { url: siteConfig.branding.logoIconPath, type: "image/svg+xml" },
      { url: "/favicon.ico", type: "image/x-icon" },
    ],
    shortcut: [siteConfig.branding.faviconPath],
    apple: [{ url: siteConfig.branding.logoPath, type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    siteName: siteConfig.companyShortName,
    title: siteConfig.metadata.openGraphTitle,
    description:
      "AI-powered software, automation systems, and launch-ready digital products with enterprise execution quality.",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.metadata.twitterTitle,
    description:
      "Modern AI consulting, custom software, workflow automation, and scalable digital systems.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const themeInitScript = `
    (function() {
      try {
        var storageKey = "cs-theme";
        var saved = localStorage.getItem(storageKey);
        var preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
        var theme = (saved === "dark" || saved === "light") ? saved : preferred;
        document.documentElement.setAttribute("data-theme", theme);
      } catch (error) {
        document.documentElement.setAttribute("data-theme", "dark");
      }
    })();
  `;

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${manrope.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-cyan-300 focus:px-4 focus:py-2 focus:text-slate-950"
        >
          Skip to main content
        </a>
        <div className="pointer-events-none fixed left-0 top-0 -z-10 h-full w-full">
          <span className="orb left-[-8rem] top-[6rem] h-56 w-56 bg-cyan-400/20" />
          <span className="orb right-[-5rem] top-[10rem] h-64 w-64 bg-violet-400/20" />
          <span className="orb bottom-[-5rem] left-[40%] h-64 w-64 bg-blue-500/20" />
        </div>
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}
