'use client'

import { useFinance } from '@/store'
import { ITransaction } from '@/types'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { SectionCard } from '@/components/layout/SectionCard'

export default function ExpensesGrafic() {
  const { KPI } = useFinance()
  const ex = KPI?.expensesChart || []

  const grouped = Object.values(
    ex.reduce((acc: any, item: any) => {
      if (!acc[item.category]) {
        acc[item.category] = { category: item.category, total: 0 }
      }
      acc[item.category].total += item.value
      return acc
    }, {})
  )

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <SectionCard
        title="Despesas por Categória"
        description="Total gasto em cada categoria"
        bodyClassName="flex h-80 flex-col justify-center"
      >
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={grouped}>
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" className='text-primary' fill='currentColor' radius={[8, 8, 0, 0]} barSize={50} />
          </BarChart>
        </ResponsiveContainer>
      </SectionCard>
    </motion.div>
  )
}