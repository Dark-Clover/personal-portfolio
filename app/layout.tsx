import type React from "react"
import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import "./globals.css"
import "../styles/accessibility.css"


// Self-hosted variable fonts (latin), in app/fonts. Downloaded once from Google Fonts,
// so builds never depend on reaching Google (that fetch failed intermittently).
const sora = localFont({
  src: "./fonts/sora.woff2",
  weight: "400 700",
  variable: "--font-sora",
  display: "swap",
})

const inter = localFont({
  src: "./fonts/inter.woff2",
  weight: "400 600",
  variable: "--font-inter",
  display: "swap",
})

const jetbrains = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  weight: "500 600",
  variable: "--font-jetbrains",
  display: "swap",
})

export const viewport: Viewport = {
  themeColor: "#0B0D0C",
  colorScheme: "dark",
}

const SITE = "https://v0-usman-arshad-portfolio.vercel.app"
const TITLE = "Usman Arshad | Full-Stack Developer, Islamabad"
const DESCRIPTION =
  "Full-stack developer in Islamabad. 38 live client projects across 6 countries: booking systems, clinic software, CRMs, e-commerce and brand sites, built with Next.js, Supabase and Stripe."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  metadataBase: new URL(SITE),
  alternates: { canonical: "/" },
  authors: [{ name: "Usman Arshad", url: SITE }],
  creator: "Usman Arshad",
  keywords: [
    "Usman Arshad",
    "full-stack developer",
    "Next.js developer",
    "Islamabad",
    "Pakistan",
    "booking system",
    "clinic management software",
    "CRM",
    "e-commerce",
    "Supabase",
    "Stripe",
  ],
  openGraph: {
    type: "website",
    url: SITE,
    siteName: "dev.usman",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Usman Arshad, full-stack developer: 38 live client projects across 6 countries" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
}

/** Structured data so search engines know who this site is about. Facts only. */
const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Usman Arshad",
  url: SITE,
  image: `${SITE}/usman-portrait.png`,
  jobTitle: "Full-Stack Developer",
  address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Bahria University Islamabad" },
  knowsAbout: ["Next.js", "React", "TypeScript", "Supabase", "Stripe", "Node.js", "React Native", "Tailwind CSS"],
  sameAs: ["https://github.com/Dark-Clover", "https://www.linkedin.com/in/usman-arshad-647235247", "https://www.instagram.com/usmaniii"],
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
        {/* "Now boarding" intro: first visit per session only, never under reduced motion. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(!sessionStorage.getItem('boarded')&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!/bot|crawl|spider|lighthouse/i.test(navigator.userAgent)){document.documentElement.classList.add('boarding');sessionStorage.setItem('boarded','1')}}catch(e){}",
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </head>
      <body className="font-sans">
        {children}
      </body>
    </html>
  )
}
