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
import { usePathname } from "next/navigation"
import { sidebarItems } from "@/lib/constantes"
import Image from "next/image"
import { useMediaQuery } from "usehooks-ts"
import { useEffect } from "react"

export const DropMenu: React.FC = () => {
  const { currentUser } = useUserStore()

  const { currentStore, tenant, setTenant } = useStore()

  useEffect(() => {
    setTenant()
  }, [setTenant])


  return (
    <div className="flex items-center gap-4">
      <NotificationBell />
      <ReloadButton />

      {/* Avatar Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Avatar>
              <AvatarImage src={tenant === 'store' || tenant === 'local' ? '/images/tudoAqui.png' : currentUser?.image ? currentUser.image : "/placeholder.png"} alt="AvatarLogo" />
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

export default function Topbar() {
  const pathname = usePathname()
  sidebarItems
  const moble = useMediaQuery('(max-width:600px)')
  const { tenant, setTenant } = useStore()


  useEffect(() => {
    setTenant()
  }, [setTenant])


  return (
    <>
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b bg-card/75  backdrop-blur md:px-6">
        <div className="">
          <Link href={'/perfil'} className="flex items-center gap-2">
            <Image
              alt={"Logotipo do GC"}
              src={tenant === 'store' || tenant === 'local' ? '/images/tudoAqui.png' : '/placeholder.png'}
              width={135}
              height={70}
              className={`sm:hidden`}
            />
            <span className="text-sm font-medium not-sm:hidden">{sidebarItems.ADMIN.find(i => i.href == pathname)?.label.toUpperCase() || 'Dashboard'}</span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <DropMenu />

        </div>
      </header>
    </>
  )
}