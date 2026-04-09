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
import Image from "next/image"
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
              <AvatarImage src={currentUser?.image ? currentUser.image : "/placeholder.png"} alt="AvatarLogo" />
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
          <DropdownMenuLabel>Sistema</DropdownMenuLabel>
          <DropdownMenuItem><Tema isMobile /> </DropdownMenuItem>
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

   const { tenant, setTenant } = useStore()
  
  
    useEffect(() => {
      setTenant()
    }, [setTenant])

  return (
    <>
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b bg-background/80 px-4 backdrop-blur md:px-6">
        <div className="flex items-center gap-2">
          <Link href={'/store/products'} className="flex items-center gap-2">
            <Image
              alt={"Logotipo do GC"}
              src={tenant === 'store' || tenant === 'local' ? '/images/tudoAqui.png' : '/placeholder.png'}
              width={moble ? 35 : 70}
              height={moble ? 35 : 70}
              className={``}
            />
            <span className="text-sm font-medium">Loja</span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <StoreDropMenu />

        </div>
      </header>
    </>
  )
}