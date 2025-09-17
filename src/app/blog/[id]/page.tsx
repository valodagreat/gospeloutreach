import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"
import { AuthContextProvider } from "../context/AuthContext"

export const metadata: Metadata = {
  title: "Gospel Outreach - Spreading the Good News",
  description:
    "A blog dedicated to spreading the good news of Jesus Christ, inspiring faith, and sharing God's love with the world.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>
        {/* Wrapped children with AuthContextProvider and Suspense boundary */}
        <Suspense fallback={<div>Loading...</div>}>
          <AuthContextProvider>{children}</AuthContextProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
