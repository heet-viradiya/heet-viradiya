import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider"

export const metadata: Metadata = {
  title: "Heet Viradiya — Full-Stack Developer & Product Builder",
  description:
    "I build useful digital products from idea to interface — with thoughtful design and reliable full-stack engineering.",
  openGraph: {
    title: "Heet Viradiya — Full-Stack Developer & Product Builder",
    description:
      "I build useful digital products from idea to interface — with thoughtful design and reliable full-stack engineering.",
    url: "https://heetviradiya.codes",
    siteName: "Heet Viradiya",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Heet Viradiya — Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Heet Viradiya — Full-Stack Developer & Product Builder",
    description:
      "I build useful digital products from idea to interface — with thoughtful design and reliable full-stack engineering.",
    images: ["/og-image.png"],
  },
  metadataBase: new URL("https://heetviradiya.codes"),
}

export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f1eb" },
    { media: "(prefers-color-scheme: dark)", color: "#121310" },
  ],
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-background text-foreground antialiased">
        <ThemeProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </ThemeProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
