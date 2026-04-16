import "./globals.css"
import { ThemeProvider } from "next-themes"
import MySessionProvider from "@/provider/session"
import { Toaster } from "sonner"
import { EasterEggs } from "@/components/layout/OnUse/EasterEggs"
import { auth } from "@/lib/auth"
import { getTenant } from "@/lib/getHost"
import Head from "./head"
import { useStore, useUserStore } from "@/store"


export const metadata = {
  title: 'GC-Gestão',
  description: 'Loja online com delivery e painel de gestão adiministrativo.',
}


export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  console.log("%cFeito com ❤ por Mateus Cassuque 🐱‍👤", "color:#0f4f27; font-size:14px; font-weight: bold;")

  const themeMode = await getTenant()
  const theme = themeMode === 'store' || themeMode === 'local' ? 'store' : 'app'

  return (
    <html lang="pt-Ao" data-theme={theme}>
      <head>
        <Head />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#1a498f" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />

        <meta name="author" content="Mateus Cassuque" />
        <meta name="designer" content="Mateus Cassuque" />
        <meta name="copyright" content="© 2025 Mateus Cassuque" />

      </head>

      <body
        className={` antialiased`}
      >
        <MySessionProvider>
          <ThemeProvider
            enableSystem={true}
            attribute="data-theme"
            defaultTheme={theme}
            forcedTheme={theme}
          // disableTransitionOnChange
          >
            {/* {userId && <NotificationProvider userId={userId} />} */}
            {/* {userId && <OneSignalManager userId={userId} />} */}
            <div className="absolute inset-0 bg-linear-to-br from-red-500/20 via-transparent to-orange-400/20 blur-3xl" />

            <div className="relative">
              {children}
            </div>


            <EasterEggs />
            <Toaster richColors position="top-right" closeButton />
          </ThemeProvider>
        </MySessionProvider>
      </body>
    </html>
  )
}
