'use client'

import { color, motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowDownRight, ArrowUpRight, LucideIcon } from 'lucide-react'
import { useEffect } from 'react'
import { ArrowTrendingDownIcon, ArrowTrendingUpIcon } from '@heroicons/react/20/solid'

const styles = [
  {
    type: 'success',
    color: 'border-green-700',
    textColor: 'text-green-700'
  },
  {
    type: 'error',
    color: 'border-red-700',
    textColor: 'text-red-700'
  },
  {
    type: 'info',
    color: 'border-cyan-700',
    textColor: 'text-cyan-700'
  },
  {
    type: 'panding',
    color: 'border-orange-600',
    textColor: 'text-orange-600'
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
  const isPositive = growth && growth >= 50
  const style = styles.find(e => e.type === mode)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <Card
        className={`rounded-2xl ${notBorder ? 'border-none shadow-none' : style?.color ? style?.color : ''} ${onclick ? 'cursor-pointer' : ''}`}
        onClick={(e) => {
          e.stopPropagation()
          e.preventDefault()
          onclick?.()
        }}
      >
        <CardContent className={`px-5 ${description ? 'h-fit' : 'h-20'}`}>
          <div className="flex gap-6 items-center">
            <Icon className='bg-secondary w-12 h-12 p-3 rounded-3xl text-primary' />
            <div className="">
              <p className="text-sm text-muted-foreground flex justify-between w-full">
                {title}
                {up ? <ArrowTrendingUpIcon className={`w-5 h-5 ${style?.textColor}`} /> : null}
                {down ? <ArrowTrendingDownIcon className={`w-5 h-5 ${style?.textColor}`} /> : null}
              </p>
              <h2 className={`text-xl sm:text-2xl ${notBorder ? 'sm:text-3xl' : ''} ${style?.textColor ? style.textColor : ''}  font-bold mt-1`}>{value}</h2>

              {growth !== undefined && (
                <div className="flex items-center mt-2 text-sm">
                  {isPositive ? (
                    <ArrowUpRight className="h-4 w-4 text-emerald-500 mr-1" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4 text-red-500 mr-1" />
                  )}
                  <span className={isPositive ? "text-emerald-500" : "text-red-500"}>
                    {growth}%
                  </span>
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