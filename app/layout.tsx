import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Hashim H Hashim | Infographics & Data Visualization Expert",
  description:
    "Professional infographics designer and data visualization specialist with 19+ years of experience. Creating compelling visual narratives for 100+ organizations including UNICEF, World Bank, Action Against Hunger, and more. Services: infographics design, data visualization, branding, communication strategy, presentation design, and digital campaigns.",
  keywords: [
    "infographics design",
    "data visualization",
    "graphic design",
    "communication strategy",
    "Nigeria designer",
    "Hashim Hashim",
    "presentation design",
    "newsletter design",
    "branding",
    "digital campaigns",
    "NGO design",
    "development sector",
    "visual storytelling",
    "fact sheets",
    "documentary production",
  ],
  authors: [{ name: "Hashim H Hashim" }],
  creator: "Hashim H Hashim",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Hashim Infographics | Data Visualization & Communication Design Expert",
    description:
      "19+ years of professional experience creating impactful infographics and data visualizations for international organizations. Specializing in visual storytelling for development, healthcare, and agriculture sectors.",
    siteName: "Hashim Infographics Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hashim Infographics | Professional Data Visualization",
    description:
      "Expert infographics designer with 100+ organizational clients worldwide. Transforming complex data into compelling visual stories.",
  },
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
