import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import { STYLE_KEY } from "@/lib/brightness-key";
import { getRootGraphJsonLd, serializeJsonLd } from "@/lib/seo";
import "./globals.css";

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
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

/** Restores the chosen brightness and starts the opening on a first visit. */
const FIRST_PAINT = `try {
  var root = document.documentElement;
  var style = localStorage.getItem("${STYLE_KEY}");
  if (style) root.style.cssText = style;
  if (location.pathname === "/" && !location.hash && !sessionStorage.opened) {
    sessionStorage.opened = "1";
    root.dataset.opening = "";
  }
} catch (error) {}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning // The script below changes it first
      className={`${hankenGrotesk.variable} antialiased`}
    >
      <body className="bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(getRootGraphJsonLd()),
          }}
        />
        {/* Runs before anything is drawn, so nothing flashes. */}
        <script dangerouslySetInnerHTML={{ __html: FIRST_PAINT }} />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
