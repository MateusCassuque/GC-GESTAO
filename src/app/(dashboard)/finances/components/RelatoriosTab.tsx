'use client'

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { useTheme } from './useTheme'

export default function RelatoriosTab({ finance }: any) {

  const grouped = Object.values(
    finance.financeData.reduce((acc: any, item: any) => {
      if (!acc[item.category]) {
        acc[item.category] = { category: item.category, total: 0 }
      }
      acc[item.category].total += item.amount
      return acc
    }, {})
  )

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <BarChart data={grouped}>
          <XAxis dataKey="category" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="total" className='text-primary' fill='currentColor' radius={[8,8,0,0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}