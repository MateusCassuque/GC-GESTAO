import "./globals.css"
import { ThemeProvider } from "next-themes"
import MySessionProvider from "@/provider/session"
import { Toaster } from "sonner"
import { EasterEggs } from "@/components/layout/OnUse/EasterEggs"
import { getTenant } from "@/lib/getHost"
import Head from "./head"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"


export const metadata = {
  applicationName: 'KShop',
  title: {
    default: 'KShop — A sua loja online, pronta para vender',
    template: '%s · KShop',
  },
  description:
    'Crie a sua loja online em minutos. Catálogo, encomendas, pagamentos, stock e entregas numa só plataforma, feita para empreendedores angolanos.',
  keywords: ['loja online', 'Angola', 'gestão', 'encomendas', 'stock', 'delivery', 'KShop'],
  authors: [{ name: 'Kodeza Lda' }],
  creator: 'Kodeza Lda',
  openGraph: {
    type: 'website',
    locale: 'pt_AO',
    siteName: 'KShop',
    title: 'KShop — A sua loja online, pronta para vender',
    description:
      'Catálogo, encomendas, pagamentos, stock e entregas numa só plataforma, feita para empreendedores angolanos.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KShop — A sua loja online, pronta para vender',
    description:
      'Crie a sua loja online em minutos. Catálogo, encomendas, pagamentos, stock e entregas numa só plataforma.',
  },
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
    <html lang="pt-Ao" data-theme={theme} suppressHydrationWarning className={`dark ${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        <Head />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#05070f" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />

        <meta name="author" content="Kodeza Lda" />
        <meta name="designer" content="Mateus Cassuque" />
        <meta name="copyright" content="© 2026 Kodeza Lda" />

      </head>

      <body
        className={` antialiased`}
      >
        <MySessionProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem={false}
            disableTransitionOnChange
          >
            {/* {userId && <NotificationProvider userId={userId} />} */}
            {/* {userId && <OneSignalManager userId={userId} />} */}
            <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-orange-400/10 blur-3xl" />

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
