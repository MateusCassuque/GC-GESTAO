import "./globals.css"
import { ThemeProvider } from "next-themes"
import MySessionProvider from "@/provider/session"
import { Toaster } from "sonner"
import { EasterEggs } from "@/components/layout/OnUse/EasterEggs"
import NotificationProvider from "@/components/notification/NotificationProvider"
import OneSignalManager from "@/components/notification/OneSignalManager"
import { auth } from "@/lib/auth"


export const metadata = {
  title: 'Freela AO — Freelancers de Angola',
  description: 'Encontre e contrate freelancers talentosos em Angola. Participe do Freela AO e conecte-se com oportunidades reais.',
}


export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  console.log("%cFeito com ❤ por Mateus Cassuque 🐱‍👤", "color:#0f4f27; font-size:14px; font-weight: bold;")

  const session = await auth() // implementação do auth
  const userId = session?.user?.id ?? null

  return (
    <html lang="pt">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#fe6c01" />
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
            enableSystem
            attribute="class"
            defaultTheme="light"
          // disableTransitionOnChange
          >
            {userId && <NotificationProvider userId={userId} />}
            {userId && <OneSignalManager userId={userId} />}

            {children}

            <script
              dangerouslySetInnerHTML={{
                __html: `
            if ('serviceWorker' in navigator) {
              navigator.serviceWorker.register('/sw.js').catch(()=>{})
              navigator.serviceWorker.addEventListener('message', (e) => {
                // quando SW notificar de push recebido -> podes atualizar badge / fetch
                if (e.data && e.data.type === 'PUSH_RECEIVED') {
                  // forced refresh of notifications or update badge
                  // ex: window.dispatchEvent(new Event('onesignal-push'))
                }
              })
            }
          `,
              }}
            />
            <EasterEggs />
            <Toaster richColors />
          </ThemeProvider>
        </MySessionProvider>
      </body>
    </html>
  )
}
