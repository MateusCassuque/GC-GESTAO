'use client'

import { useFinance } from '@/store'
import { ITransaction } from '@/types'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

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
      className="rounded-2xl shadow flex flex-col h-96 justify-center border bg-card p-4"
    >
      <h3 className="mb-4 text-lg font-semibold">Despesas por Categória</h3>
      <ResponsiveContainer className={`text-red-500`}>
        <BarChart data={grouped}>
          {/* <CartesianGrid strokeDasharray="5 5" /> */}

          <XAxis dataKey="category" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="total" className='text-primary' fill='currentColor' radius={[8, 8, 0, 0]} barSize={50} />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  )
}