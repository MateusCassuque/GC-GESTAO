'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowDownRight, ArrowUpRight, LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

const styles = [
  {
    type: 'success',
    color: 'border-emerald-600/40',
    textColor: 'text-emerald-600 dark:text-emerald-400'
  },
  {
    type: 'error',
    color: 'border-red-600/40',
    textColor: 'text-red-600 dark:text-red-400'
  },
  {
    type: 'info',
    color: 'border-cyan-600/40',
    textColor: 'text-cyan-700 dark:text-cyan-400'
  },
  {
    type: 'panding',
    color: 'border-orange-500/40',
    textColor: 'text-orange-600 dark:text-orange-400'
  },
]

interface StatCardProps {
  title: string
  description?: React.ReactNode
  value?: string | number
  delay?: number
  icon: LucideIcon
  notBorder?: boolean
  growth?: number
  mode?: 'success' | 'error' | 'info' | 'panding'

  up?: boolean
  down?: boolean

  onclick?: () => void
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  delay = 0,
  icon: Icon,
  notBorder,
  mode,
  description,
  growth,
  up,
  down,
  onclick
}) => {
  const isPositive = growth !== undefined && growth >= 0
  const style = styles.find(e => e.type === mode)

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
    >
      <Card
        className={cn(
          "group relative overflow-hidden rounded-2xl py-0 shadow-sm transition-shadow duration-300 hover:shadow-md",
          notBorder ? 'border-none bg-transparent shadow-none' : '',
          style?.color,
          onclick ? 'cursor-pointer' : ''
        )}
        onClick={(e) => {
          e.stopPropagation()
          e.preventDefault()
          onclick?.()
        }}
      >
        {!notBorder ? (
          <div className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
        ) : null}

        <CardContent className={cn("relative px-4 py-4 sm:px-5 sm:py-5", description ? 'h-fit' : '')}>
            <div className="flex items-center gap-3 sm:gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon className="size-5" />
            </span>

            <div className="min-w-0 flex-1">
              <p className="flex items-center justify-between gap-2 text-sm text-muted-foreground">
                <span className="truncate">{title}</span>
                {up ? <ArrowUpRight className={cn("size-5 shrink-0", style?.textColor)} /> : null}
                {down ? <ArrowDownRight className={cn("size-5 shrink-0", style?.textColor)} /> : null}
              </p>

              <h2 className={cn(
                "mt-1 truncate text-xl font-semibold tracking-tight tabular-nums sm:text-2xl",
                notBorder ? 'sm:text-3xl' : '',
                style?.textColor
              )}>
                {value}
              </h2>

              {growth !== undefined && (
                <div className={cn(
                  "mt-1.5 flex items-center gap-1 text-xs font-medium",
                  isPositive ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"
                )}>
                  {isPositive ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}
                  <span>{growth}%</span>
                </div>
              )}

              {description}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
