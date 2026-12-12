import type { Metadata, Viewport } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Providers } from "@/components/providers";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PROFILE } from "@/data/portfolio";
import { getRootGraphJsonLd, serializeJsonLd } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-title-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
});

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf6eb" },
    { media: "(prefers-color-scheme: dark)", color: "#14181b" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.portfolioUrl),
  title: {
    default: `${PROFILE.name} — ${PROFILE.role} | Next.js, TypeScript & AI`,
    template: `%s | ${PROFILE.name}`,
  },
  description: PROFILE.summary,
  applicationName: `${PROFILE.name} Portfolio`,
  authors: [{ name: PROFILE.name, url: PROFILE.portfolioUrl }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
  category: "technology",
  keywords: [
    "Heet Viradiya",
    "Heet115",
    "Full-Stack Developer",
    "Full-Stack Developer India",
    "Next.js Developer Ahmedabad",
    "TypeScript Engineer",
    "React Developer",
    "Supabase",
    "PostgreSQL",
    "MongoDB",
    "Firebase",
    "Google Generative AI",
    "369 TradeDesk",
    "IPOLog",
    "BankLog",
    "LearnOps",
    "CampusClaim",
    "Present Perfect",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: `${PROFILE.name} — ${PROFILE.role}`,
    title: `${PROFILE.name} — ${PROFILE.role} | Next.js, TypeScript & AI`,
    description: PROFILE.summary,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.summary,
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
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(getRootGraphJsonLd()),
          }}
        />
        <Script id="color-scheme-init" strategy="beforeInteractive">
          {`try{var s=localStorage.getItem("color-scheme");if(s==="light"||s==="dark"){var m=document.querySelector('meta[name="color-scheme"]');if(m)m.content=s;}}catch(e){}`}
        </Script>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Providers>
          <ScrollProgress />
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
