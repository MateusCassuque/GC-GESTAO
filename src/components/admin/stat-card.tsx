'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { LucideIcon } from 'lucide-react'
import { Button } from '../ui/button'

interface StatCardProps {
  title: string
  value: string | number
  delay?: number
  icon: LucideIcon
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, delay = 0, icon: Icon }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <Card className="rounded-2xl">
        <CardContent className="px-5">
          <div className="flex gap-6 items-center">
            <Icon className='bg-secondary w-12 h-12 p-3 rounded-full text-primary' />
            <div className="">
              <p className="text-sm text-muted-foreground">{title}</p>
              <h2 className="text-2xl font-bold mt-1">{value}</h2>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}