import type React from "react"
import type { Metadata, Viewport } from "next"
import { Sora, Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import "../styles/accessibility.css"


// Self-hosted at build time by next/font (no runtime request to Google)
const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-sora",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
})

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
})

export const viewport: Viewport = {
  themeColor: "#0B0D0C",
  colorScheme: "dark",
}

export const metadata: Metadata = {
  title: "Usman Arshad | Developer Portfolio",
  description: "Full-stack developer specializing in web and mobile applications",
  metadataBase: new URL("https://www.usmanarshad.tech"),
  openGraph: {
    title: "Usman Arshad | Developer Portfolio",
    description: "Full-stack developer specializing in web and mobile applications",
    images: ["/og-image.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Usman Arshad | Developer Portfolio",
    description: "Full-stack developer specializing in web and mobile applications",
    images: ["/og-image.png"],
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sora.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <head>
        {/* Marks JS as available before first paint so scroll reveals never hide content for no-JS visitors */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="font-sans">
        {children}
      </body>
    </html>
  )
}
