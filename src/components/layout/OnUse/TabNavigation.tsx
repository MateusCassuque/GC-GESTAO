'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { sidebarItems } from '@/lib/constantes'
import { useState, useTransition } from 'react'
import { Progress } from '@/components/ui/progress'

export function TabNavigation({ role }: { role: string }) {
  const pathname = usePathname()
  const [count, setCount] = useState(0)
  const [padding, StartTransition] = useTransition()


  const handleCount = (value: number) => {
    setInterval(() => {
      if (!padding) {
        setCount(count => count - count)
        return clearInterval(undefined)
      }
      setCount(count => count + value)
    }, 500)
  }


  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex flex-col bg-card border-t px-2 sm:hidden">
        {padding ? <Progress value={count} /> : undefined}

        <div className="flex w-full items-center justify-around py-3">
          {(sidebarItems[role as keyof typeof sidebarItems] || []).map(tab => {
            const isActive = pathname === tab.href
            const Icon = tab.icon

            return (
              <Link key={tab.href} href={tab.href} className="relative flex flex-col items-center gap-1"
                onClick={() => StartTransition(() => {
                  handleCount(50)
                })}
              >
                <motion.div
                  animate={{
                    scale: isActive ? 1.2 : 1,
                    color: isActive ? 'var(--primary)' : 'var(--muted-foreground)',
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="flex flex-col items-center"
                >
                  <Icon size={20} />
                  <span className="text-xs">{tab.label}</span>
                </motion.div>

                {/* Indicador animado */}
                {isActive && (
                  <motion.span
                    layoutId="tab-indicator"
                    className="absolute -bottom-2 h-1 w-14 rounded-full bg-primary"
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  />
                )}
              </Link>
            )
          })}

        </div>
      </nav>
    </>
  )
}
