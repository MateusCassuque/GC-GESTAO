import "./globals.css"
import { ThemeProvider } from "next-themes"
import MySessionProvider from "@/provider/session"
import { Toaster } from "sonner"
import { EasterEggs } from "@/components/layout/OnUse/EasterEggs"
// import NotificationProvider from "@/components/notification/NotificationProvider"
// import OneSignalManager from "@/components/notification/OneSignalManager"
import { auth } from "@/lib/auth"
import { getTenant } from "@/lib/getHost"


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

  const session = await auth() // implementação do auth
  // const userId = session?.user?.id ?? null
  // const { theme, setTheme } = useTheme
  const themeMode = await getTenant()
  const theme = themeMode === 'store' || themeMode === 'local' ? 'store' : 'app'
  return (
    <html lang="pt-Ao" data-theme={theme}>
      <head>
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
            {children}


            <EasterEggs />
            <Toaster richColors position="top-right" closeButton />
          </ThemeProvider>
        </MySessionProvider>
      </body>
    </html>
  )
}
