'use client'

import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useStore, useUserStore } from "@/store"
import { signOut } from "next-auth/react"
import Link from "next/link"
import { LogIn, LogOut, Settings2, User } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tema } from "../shared"
import NotificationBell from "../notification/NotificationBell"
import { ReloadButton } from "./reload-button"
import { QuickSearch } from "./quickSearch"
import { usePathname } from "next/navigation"
import { sidebarItems } from "@/lib/constantes"
import { KShopLogo } from "@/components/brand/kshop-logo"
import { useEffect } from "react"

/** Título da página a partir da rota actual (procura em todos os perfis) */
function getPageTitle(pathname: string): string {
  const allItems = Object.values(sidebarItems).flat()
  const match = allItems
    .filter(i => pathname === i.href || pathname.startsWith(`${i.href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0]

  if (match) return match.label

  // Rotas fora do menu lateral
  const fallback: [string, string][] = [
    ['/settings', 'Configurações'],
    ['/perfil', 'Perfil'],
    ['/admin/stores', 'Lojas'],
    ['/payments', 'Pagamentos'],
    ['/deliveryStock', 'Stock Entregadores'],
    ['/parceiros/e-stock', 'E-Stock'],
    ['/orders/customer', 'Os Meus Pedidos'],
  ]

  const extra = fallback
    .filter(([href]) => pathname === href || pathname.startsWith(`${href}/`))
    .sort((a, b) => b[0].length - a[0].length)[0]

  return extra?.[1] || 'Dashboard'
}

export const DropMenu: React.FC = () => {
  const { currentUser } = useUserStore()

  const { setTenant } = useStore()

  useEffect(() => {
    setTenant()
  }, [setTenant])


  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      <NotificationBell />
      <ReloadButton />

      {/* Avatar Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="rounded-full p-0.5">
            <Avatar className="size-8 ring-2 ring-border ring-offset-2 ring-offset-background">
              <AvatarImage src={currentUser?.image || '/images/kshop-mark.png'} alt="KShop" />
              <AvatarFallback>
                {currentUser?.name?.[0]?.toUpperCase() || 'U'}
              </AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-56">

          {currentUser?.id && (
            <>
              <DropdownMenuLabel className="text-muted-foreground text-xs font-medium">
                {currentUser.name || 'Conta'}
              </DropdownMenuLabel>
              <DropdownMenuSeparator />

              <DropdownMenuItem asChild>
                <Link href={`/perfil`}>
                  <User className="w-4 h-4 mr-2 text-primary" />
                  Perfil
                </Link>
              </DropdownMenuItem>

              <DropdownMenuItem asChild>
                <Link href={`/settings`}>
                  <Settings2 className="w-4 h-4 mr-2 text-primary" />
                  Definições
                </Link>
              </DropdownMenuItem>

              <DropdownMenuSeparator />
            </>
          )}

          <DropdownMenuSeparator />

          <DropdownMenuLabel className="text-muted-foreground text-xs font-medium">Sistema</DropdownMenuLabel>
          <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
            <Tema isMobile />
          </DropdownMenuItem>

          {currentUser?.id
            ?
            <DropdownMenuItem asChild>
              <Link
                href={'/#'}
                onClick={(e) => {
                  e.preventDefault()
                  signOut()
                }}>
                <LogOut size={18} className="mr-2 text-destructive" />
                <span className="text-destructive">Sair</span>
              </Link>
            </DropdownMenuItem>
            :
            <DropdownMenuItem asChild>
              <Link href={'/entrar'}>
                <LogIn size={18} className="mr-2 text-primary" />
                Entrar
              </Link>
            </DropdownMenuItem>
          }
        </DropdownMenuContent>
      </DropdownMenu>
    </div >
  )
}

export default function Topbar() {
  const pathname = usePathname()
  const { setTenant } = useStore()
  const title = getPageTitle(pathname)

  useEffect(() => {
    setTenant()
  }, [setTenant])


  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-3 border-b border-border bg-background/70 px-3 backdrop-blur-2xl sm:px-5 lg:px-7 dark:border-white/10 dark:bg-[#05070f]/70">
      {/* linha divisória que desvanece nas pontas */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-sky-400/30 to-transparent" />

      {/* Marca (mobile) + título */}
      <div className="flex min-w-0 items-center gap-3 md:w-52 lg:w-60">
        <Link href={'/perfil'} className="flex shrink-0 items-center md:hidden" aria-label="KShop">
          <KShopLogo compact variant="auto" />
        </Link>

        <div className="min-w-0">
          <p className="hidden text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground/80 md:block">
            Painel
          </p>
          <h1 className="truncate text-[15px] font-semibold leading-tight tracking-tight sm:text-base">
            {title}
          </h1>
        </div>
      </div>

      {/* Pesquisa rápida */}
      <div className="flex flex-1 justify-center px-1">
        <QuickSearch />
      </div>

      {/* Acções */}
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <DropMenu />
      </div>
    </header>
  )
}
