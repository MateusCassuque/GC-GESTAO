'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, CornerDownLeft, type LucideIcon } from 'lucide-react'
import { sidebarItems } from '@/lib/constantes'
import { useUserStore } from '@/store'
import { cn } from '@/lib/utils'

type Entry = { label: string; href: string; icon?: LucideIcon; group?: string }

/** Rotas que não vivem no menu lateral mas devem ser pesquisáveis. */
const extraRoutes: Entry[] = [
  { label: 'Perfil', href: '/perfil', group: 'Conta' },
  { label: 'Definições', href: '/settings', group: 'Conta' },
  { label: 'Pagamentos', href: '/payments', group: 'Finanças' },
  { label: 'Stock de Entregadores', href: '/deliveryStock', group: 'Stock' },
  { label: 'Os Meus Pedidos', href: '/orders/customer', group: 'Encomendas' },
]

export function QuickSearch() {
  const { currentUser } = useUserStore()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const boxRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  const entries = useMemo<Entry[]>(() => {
    const menu = (sidebarItems[currentUser?.role as keyof typeof sidebarItems] || []).map(item => ({
      label: item.label,
      href: item.href,
      icon: item.icon,
      group: 'Navegação',
    }))

    const seen = new Set(menu.map(m => m.href))
    const extras = extraRoutes.filter(r => !seen.has(r.href))

    return [...menu, ...extras]
  }, [currentUser?.role])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return entries.slice(0, 6)
    return entries.filter(e => e.label.toLowerCase().includes(q) || e.href.includes(q)).slice(0, 6)
  }, [entries, query])

  useEffect(() => setActive(0), [query])

  // fecha ao clicar fora
  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    setQuery('')
    router.push(href)
  }

  return (
    <div ref={boxRef} className="relative hidden w-full max-w-xs md:block">
      <div
        className={cn(
          'flex h-9 items-center gap-2 rounded-xl border bg-card/60 px-3 text-sm transition-all duration-200',
          'focus-within:border-primary/40 focus-within:bg-card focus-within:shadow-sm'
        )}
      >
        <Search className="size-4 shrink-0 text-muted-foreground" />
        <input
          value={query}
          onChange={e => { setQuery(e.target.value); setOpen(true) }}
          onFocus={() => setOpen(true)}
          onKeyDown={e => {
            if (e.key === 'ArrowDown') {
              e.preventDefault()
              setActive(a => Math.min(a + 1, results.length - 1))
            } else if (e.key === 'ArrowUp') {
              e.preventDefault()
              setActive(a => Math.max(a - 1, 0))
            } else if (e.key === 'Enter' && results[active]) {
              e.preventDefault()
              go(results[active].href)
            } else if (e.key === 'Escape') {
              setOpen(false)
            }
          }}
          placeholder="Pesquisar página…"
          aria-label="Pesquisar página"
          className="h-full w-full border-0 bg-transparent p-0 text-sm outline-none placeholder:text-muted-foreground/80"
        />
        <kbd className="hidden shrink-0 items-center gap-1 rounded-md border bg-muted/60 px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground lg:flex">
          <CornerDownLeft className="size-3" />
        </kbd>
      </div>

      {open && (
        <div className="absolute left-0 right-0 top-11 z-50 overflow-hidden rounded-xl border bg-popover p-1.5 shadow-[var(--shadow-float)]">
          {results.length === 0 ? (
            <p className="px-3 py-6 text-center text-xs text-muted-foreground">
              Nenhum resultado para “{query}”
            </p>
          ) : (
            results.map((r, i) => {
              const Icon = r.icon
              return (
                <button
                  key={r.href}
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(r.href)}
                  className={cn(
                    'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors',
                    i === active ? 'bg-accent text-foreground' : 'text-muted-foreground'
                  )}
                >
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-background text-foreground/70 ring-1 ring-border">
                    {Icon ? <Icon className="size-3.5" /> : <Search className="size-3.5" />}
                  </span>
                  <span className="min-w-0 flex-1 truncate font-medium">{r.label}</span>
                  <span className="shrink-0 text-[10px] uppercase tracking-wide text-muted-foreground/70">
                    {r.group}
                  </span>
                </button>
              )
            })
          )}
        </div>
      )}
    </div>
  )
}
