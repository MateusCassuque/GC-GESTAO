'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { sidebarItems } from '@/lib/constantes'
import { useEffect, useState, useTransition } from 'react'
import { Progress } from '@/components/ui/progress'
import { cn } from '@/lib/utils'

export function TabNavigation({ role }: { role: string }) {
  const pathname = usePathname()
  const [count, setCount] = useState(0)
  const [isPending, startTransition] = useTransition()

  const items = sidebarItems[role as keyof typeof sidebarItems] || []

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
    <nav className="fixed inset-x-3 bottom-3 z-50 flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-background/85 shadow-[var(--shadow-float)] backdrop-blur-2xl sm:hidden">
      <Progress
        value={count}
        className={cn("h-0.5 rounded-none transition-opacity", isPending ? "opacity-100" : "opacity-0")}
      />

      <div className="flex w-full items-center justify-around px-1.5 pb-[calc(env(safe-area-inset-bottom)+0.25rem)] pt-1.5">
        {items.map(tab => {
          const isActive = pathname === tab.href
          const Icon = tab.icon

          return (
            <Link
              key={tab.href}
              href={tab.href}
              onClick={() => startTransition(() => { })}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'relative flex min-w-0 flex-1 flex-col items-center gap-1 rounded-xl py-1.5 transition-colors',
                isActive ? 'bg-primary/10' : 'hover:bg-accent/60'
              )}
            >
              <motion.div
                animate={{ scale: isActive ? 1.06 : 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className={cn(
                  'flex flex-col items-center gap-0.5 transition-colors',
                  isActive ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                <Icon size={20} strokeWidth={isActive ? 2.3 : 1.9} />
                <span className="max-w-full truncate text-[11px] font-medium">
                  {tab.label}
                </span>
              </motion.div>

              {isActive && (
                <motion.span
                  layoutId="tab-indicator"
                  className="absolute -top-1.5 h-0.5 w-7 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
