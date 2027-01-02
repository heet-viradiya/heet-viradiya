import type { Metadata, Viewport } from "next";
import { Fraunces, Geist } from "next/font/google";
import Script from "next/script";
import { Providers } from "@/components/providers";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import { getRootGraphJsonLd, serializeJsonLd } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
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
    { media: "(prefers-color-scheme: dark)", color: "#0d1013" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.portfolioUrl),
  title: {
    default: `${PROFILE.name} | ${PROFILE.role} in Ahmedabad`,
    template: `%s | ${PROFILE.name}`,
  },
  description: PROFILE.summary,
  applicationName: PROFILE.name,
  authors: [{ name: PROFILE.name, url: PROFILE.portfolioUrl }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
  category: "technology",
  keywords: [
    "Heet Viradiya",
    "heet-viradiya",
    "Full-Stack Developer",
    "Full-Stack Developer India",
    "Next.js Developer Ahmedabad",
    "TypeScript Engineer",
    "React Developer",
    "Freelance web developer Ahmedabad",
    "Web developer internship",
    ...PROJECTS.map((project) => project.title),
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: PROFILE.name,
    title: `${PROFILE.name} | ${PROFILE.role} in Ahmedabad`,
    description: PROFILE.summary,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} | ${PROFILE.role}`,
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
      className={`${geistSans.variable} ${fraunces.variable} h-full antialiased`}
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
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
