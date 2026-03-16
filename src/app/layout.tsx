import "./globals.css"
import { AppNavbar } from "@/components/app-navbar"
import { SonnerProvider } from "@/components/sonner-provider"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>

        <AppNavbar />

        <main className="max-w-6xl mx-auto p-6">
          {children}
        </main>

        <SonnerProvider />

      </body>
    </html>
  )
}