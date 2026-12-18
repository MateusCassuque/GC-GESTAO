'use client'
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useStore, useUserStore } from "@/store"
import { signOut } from "next-auth/react"
import Link from "next/link"
import { LogIn, LogOut, Settings2, User } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useParams, usePathname } from "next/navigation"
import { KShopLogo } from "@/components/brand/kshop-logo"
import NotificationBell from "@/components/notification/NotificationBell"
import { StoreReloadButton } from "../store-reload-button"
import { Tema } from "@/components/shared"
import { useEffect } from "react"

function getSubdomainSlug() {
  if (typeof window === 'undefined') return ''
  const hostname = window.location.hostname

  if (hostname.endsWith('.vercel.app')) return ''

  if (hostname.includes('localhost')) {
    const parts = hostname.split('.')
    return parts.length > 1 ? parts[0] : ''
  }

  const parts = hostname.split('.')
  if (parts.length <= 2) return ''

  const subdomain = parts[0]
  if (['www', 'gc-gestao', 'tudo-aqui'].includes(subdomain)) return ''

  return subdomain
}

export const StoreDropMenu: React.FC = () => {
  const { currentUser } = useUserStore()

  return (
    <div className="flex items-center gap-4">
      <NotificationBell />
      <StoreReloadButton />

      {/* Avatar Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Avatar>
              <AvatarImage src={currentUser?.image ? currentUser.image : "/images/kshop-mark.png"} alt="KShop" />
              <AvatarFallback>FLA</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="bg-background">

          {currentUser?.id && (
            <>
              <DropdownMenuLabel>Conta</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {/* <DropdownMenuItem>Settings</DropdownMenuItem> */}
              <Link href={`/perfil`} className="hover:text-primary">
                <DropdownMenuItem>
                  <div className="flex">
                    <User className="w-4 h-4 mr-2 text-primary" />
                    {currentUser.name ? currentUser.name : 'Perfil'}
                  </div>
                </DropdownMenuItem>
              </Link>

              <Link href={`/settings`} className="hover:text-primary">
                <DropdownMenuItem>
                  <div className="flex">
                    <Settings2 className="w-4 h-4 mr-2 text-primary" />
                    Definições de usuário
                  </div>
                </DropdownMenuItem>
              </Link>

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
                className="flex items-center w-full text-muted-foreground hover:text-primary transition-colors font-medium"
                onClick={(e) => {
                  e.preventDefault()
                  signOut()
                }}>
                <LogOut size={20} className="mr-3 text-primary" />
                Sair
              </Link>
            </DropdownMenuItem>
            :
            <DropdownMenuItem asChild>
              <Link
                href={'/entrar'}
                className="flex items-center w-full text-muted-foreground hover:text-primary transition-colors font-medium">
                <LogIn size={20} className="mr-3 text-primary" />
                Entrar
              </Link>
            </DropdownMenuItem>
          }
        </DropdownMenuContent>
      </DropdownMenu>
    </div >
  )
}

export default function StoreTopbar() {
  const { currentStoreSlug, fetchStore, setTenant } = useStore()
  const params = useParams<{ slug?: string | string[] }>()
  const pathname = usePathname()

  const routeSlug = Array.isArray(params?.slug) ? params.slug[0] : params?.slug

  useEffect(() => {
    setTenant()
  }, [setTenant])

  useEffect(() => {
    if (routeSlug) return

    const hostSlug = getSubdomainSlug()
    if (!hostSlug) return
    if (currentStoreSlug?.slug === hostSlug) return

    fetchStore(hostSlug)
  }, [routeSlug, pathname, currentStoreSlug?.slug, fetchStore])

  const homeHref = currentStoreSlug?.slug ? `/store/${currentStoreSlug.slug}` : '/store/products'

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/80 backdrop-blur-2xl dark:border-white/10 dark:bg-[#05070f]/80">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-sky-400/40 to-transparent" />

        <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4">
          <Link href={homeHref} className="flex min-w-0 items-center gap-3">
            <KShopLogo variant="auto" />

            {currentStoreSlug?.name ? (
              <span className="hidden min-w-0 items-center gap-2.5 border-l border-border pl-3 sm:flex dark:border-white/10">
                <span className="relative size-8 shrink-0 overflow-hidden rounded-lg border border-border/70 bg-muted/40 dark:border-white/10">
                  <img
                    src={currentStoreSlug.logo || '/images/kshop-mark.png'}
                    alt=""
                    className="size-full object-cover"
                  />
                </span>
                <span className="min-w-0">
                  <span className="block max-w-48 truncate text-sm font-semibold leading-tight">
                    {currentStoreSlug.name}
                  </span>
                  <span className="block text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                    Vitrine online
                  </span>
                </span>
              </span>
            ) : null}
          </Link>

          <StoreDropMenu />
        </div>
      </header>
    </>
  )
}
