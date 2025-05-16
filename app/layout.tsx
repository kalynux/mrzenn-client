import type React from "react"
import "./globals.css"
import { ThemeProvider } from "./components/theme-provider"
import { LanguageProvider } from "./components/language-provider"
import Header from "./components/header/header"
import Footer from "./components/footer/footer"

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
            <Header />
            <main>{children}</main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
