"use client"
import { motion } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { sidebarItems } from "@/lib/constantes"
import { useEffect, useState, useTransition } from "react"
import { Progress } from "../../ui/progress"
import Image from "next/image"
import { useStore } from "@/store"
import { KShopLogo } from "@/components/brand/kshop-logo"


export function Sidebar({ role, }: { role: string }) {
  const pathname = usePathname()
  const [isPending, startTransition] = useTransition()
  const [count, setCount] = useState(0)
  const { currentStore, setTenant } = useStore()

  const items = sidebarItems[role as keyof typeof sidebarItems] || []
  const planName = currentStore?.subscriptions?.plan?.name

  useEffect(() => {
    setTenant()
  }, [setTenant])

  // 💠 barra de progresso animada só durante a transição de navegação
  useEffect(() => {
    if (!isPending) {
      setCount(0)
      return
    }

    setCount(15)
    const id = setInterval(() => setCount(c => (c < 85 ? c + 15 : c)), 180)
    return () => clearInterval(id)
  }, [isPending])

  return (
    <motion.div
      initial={{ x: -60, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 140, damping: 20 }}
      className="flex h-full flex-col"
    >
      {/* Marca */}
      <div className="relative flex h-20 shrink-0 flex-col justify-center gap-1 border-b border-sidebar-border px-4">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/[0.10] via-transparent to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/60 to-transparent"
        />
        <Link href="/" className="relative inline-flex w-fit" aria-label="KShop — início">
          <KShopLogo variant="auto" />
        </Link>
        <p className="relative text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground/70">
          Painel de gestão
        </p>
      </div>

      {/* Navegação */}
      <nav className="no-scrollbar flex-1 overflow-y-auto px-3 py-4">
        <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground/70">
          Menu
        </p>

        <div className="space-y-1">
          {items.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`)

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => startTransition(() => { })}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm font-medium transition-all duration-200",
                  active
                    ? "bg-primary/[0.09] text-primary ring-1 ring-primary/15"
                    : "text-muted-foreground hover:bg-accent/70 hover:text-foreground"
                )}
              >
                {/* indicador activo */}
                {active ? (
                  <motion.span
                    layoutId="sidebar-indicator"
                    className="absolute inset-y-2 -left-3 w-1 rounded-r-full bg-primary"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                ) : null}

                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-lg transition-all duration-200",
                    active
                      ? "brand-gradient text-[#03101f] shadow-[0_6px_18px_-8px_rgba(34,184,255,0.9)]"
                      : "text-muted-foreground group-hover:bg-background group-hover:text-foreground group-hover:shadow-sm"
                  )}
                >
                  <item.icon className="h-[17px] w-[17px]" />
                </span>

                <span className="truncate">{item.label}</span>
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Progresso de navegação */}
      <div className="px-4">
        <Progress value={count} className={cn("h-1 transition-opacity", isPending ? "opacity-100" : "opacity-0")} />
      </div>

      {/* Cartão da loja / conta */}
      <div className="mt-3 border-t border-sidebar-border p-3">
        <div className="flex items-center gap-2.5 rounded-xl border border-sidebar-border bg-card/60 p-2.5">
          <div className="relative size-9 shrink-0 overflow-hidden rounded-lg bg-muted ring-1 ring-border">
            <Image
              fill
              alt="Logotipo da loja"
              src={currentStore?.logo || '/images/kshop-mark.png'}
              className="object-cover"
              sizes="36px"
            />
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold leading-tight">
              {currentStore?.name || (role === 'ADMIN' ? 'Plataforma' : 'A minha loja')}
            </p>
            <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
              {planName || (role === 'ADMIN' ? 'Administração' : 'Loja')}
            </p>
          </div>

          <span
            title={currentStore ? (currentStore.isActive ? 'Activa' : 'Inactiva') : 'Online'}
            className={cn(
              "size-2 shrink-0 rounded-full ring-4",
              currentStore && !currentStore.isActive
                ? "bg-amber-500 ring-amber-500/15"
                : "bg-emerald-500 ring-emerald-500/15"
            )}
          />
        </div>
      </div>
    </motion.div>
  )
}
