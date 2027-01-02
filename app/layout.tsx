import type { Metadata, Viewport } from "next";
import { PROFILE } from "@/data/portfolio";
import { STYLE_KEY } from "@/lib/brightness-key";
import { getRootGraphJsonLd, serializeJsonLd } from "@/lib/seo";
import "./font.css";
import "./globals.css";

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
  description: PROFILE.searchDescription,
  applicationName: PROFILE.name,
  authors: [{ name: PROFILE.name, url: PROFILE.portfolioUrl }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
  category: "technology",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: PROFILE.name,
    title: `${PROFILE.name} | ${PROFILE.role} in Ahmedabad`,
    description: PROFILE.searchDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} | ${PROFILE.role}`,
    description: PROFILE.searchDescription,
  },
  // Pages are open to search by default. This allows large pictures and full
  // text beside a result, without clashing with "noindex" on the 404 page.
  robots: {
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
};

/**
 * Restores the chosen brightness, and starts the opening whenever the
 * home page is loaded or refreshed.
 */
const FIRST_PAINT = `try {
  var root = document.documentElement;
  var style = localStorage.getItem("${STYLE_KEY}");
  if (style) root.style.cssText = style;
  var visit = performance.getEntriesByType("navigation")[0];
  var isReturn = visit && visit.type === "back_forward";
  if (location.pathname === "/" && !location.hash && !isReturn) {
    history.scrollRestoration = "manual";
    root.dataset.opening = "";
  }
} catch (error) {}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth" // New pages open at their place at once
      suppressHydrationWarning // The script below changes it first
      className="scroll-smooth antialiased [scrollbar-color:var(--muted)_transparent] [scrollbar-width:thin] motion-reduce:scroll-auto"
    >
      <body className="overflow-x-clip bg-background font-sans leading-snug font-medium wrap-break-word text-foreground selection:bg-foreground selection:text-background">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(getRootGraphJsonLd()),
          }}
        />
        {/* Runs before anything is drawn, so nothing flashes. */}
        <script dangerouslySetInnerHTML={{ __html: FIRST_PAINT }} />
        <a href="#main-content" className="fixed start-4 -top-full z-200 bg-foreground px-5 py-3 text-background focus:top-4 forced-colors:border-2">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
