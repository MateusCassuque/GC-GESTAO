'use client'
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useStore, useUserStore } from "@/store"
import { signOut } from "next-auth/react"
import Link from "next/link"
import { LogIn, LogOut, Settings2, User } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { usePathname } from "next/navigation"
import { sidebarItems } from "@/lib/constantes"
import { KShopLogo } from "@/components/brand/kshop-logo"
import NotificationBell from "@/components/notification/NotificationBell"
import { StoreReloadButton } from "../store-reload-button"
import { Tema } from "@/components/shared"
import { useMediaQuery } from "usehooks-ts"
import { useEffect } from "react"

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

              {/* {(currentUser.role == 'FREELANCER' && currentUser.pessoa?.id) && (
                <Link href={`/settings/skills`} className="hover:text-primary">
                  <DropdownMenuItem>
                    <div className="flex">
                      <PowerCircleIcon className="w-4 h-4 mr-2 text-primary" />
                      Definições de Abilidades
                    </div>
                  </DropdownMenuItem>
                </Link>
              )} */}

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
  sidebarItems
  const moble = useMediaQuery('(max-width:600px)')

  const { currentStoreSlug, setTenant } = useStore()


  useEffect(() => {
    setTenant()
  }, [setTenant])

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/80 px-4 backdrop-blur-2xl md:px-6 dark:border-white/10 dark:bg-[#05070f]/80">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-sky-400/40 to-transparent" />

        <Link href={'/store/products'} className="flex min-w-0 items-center gap-3">
          <KShopLogo variant="auto" />
          {currentStoreSlug?.name ? (
            <span className="hidden max-w-48 truncate border-l border-border pl-3 text-sm font-medium text-muted-foreground sm:block dark:border-white/10 dark:text-slate-300">
              {currentStoreSlug.name}
            </span>
          ) : null}
        </Link>

        <div className="flex items-center gap-4">
          <StoreDropMenu />

        </div>
      </header>
    </>
  )
}