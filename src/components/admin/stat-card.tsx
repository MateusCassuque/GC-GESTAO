'use client'

import { color, motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { LucideIcon } from 'lucide-react'
import { useEffect } from 'react'

const styles = [
  {
    type: 'success',
    color: 'border-green-500',
    textColor: 'text-green-500'
  },
  {
    type: 'error',
    color: 'border-red-500',
    textColor: 'text-red-500'
  },
  {
    type: 'info',
    color: 'border-cyan-500',
    textColor: 'text-cyan-500'
  },
  {
    type: 'panding',
    color: 'border-orange-300',
    textColor: 'text-orange-300'
  },
]

interface StatCardProps {
  title: string
  description?: React.ReactNode
  value?: string | number
  delay?: number
  icon: LucideIcon
  notBorder?: boolean

  mode?: 'success' | 'error' | 'info' | 'panding'

}

export const StatCard: React.FC<StatCardProps> = ({ title, value, delay = 0, icon: Icon, notBorder, mode, description }) => {
  const style = styles.find(e => e.type === mode)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <Card className={`rounded-2xl ${notBorder ? 'border-none shadow-none' : style?.color ? style?.color : ''}`}
      >
        <CardContent className="px-5">
          <div className="flex gap-6 items-center">
            <Icon className='bg-secondary w-12 h-12 p-3 rounded-full text-primary' />
            <div className="">
              <p className="text-sm text-muted-foreground">{title}</p>
              <h2 className={`text-xl sm:text-2xl ${notBorder ? 'sm:text-3xl' : ''} ${style?.textColor ? style.textColor : ''}  font-bold mt-1`}>{value}</h2>

              {description}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}