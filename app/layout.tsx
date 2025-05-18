import type React from "react"
import "./globals.css"
import { ThemeProvider } from "./components/theme-provider"
import { LanguageProvider } from "./components/language-provider"

export const metadata = {
  title: "MrZenn WhatsApp Bot",
  description: "Connect with your customers instantly through WhatsApp",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <LanguageProvider>
            <main>{children}</main>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
