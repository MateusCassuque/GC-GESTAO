'use client'

import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { SectionCard } from '@/components/layout/SectionCard'

export default function GraficComparation({lista}:{lista:{name:string,value:number}[]}) {

  const grouped = Object.values(
    lista.reduce((acc: any, item: { name: string, value: number }) => {
      if (!acc[item.name]) {
        acc[item.name] = { name: item.name, total: 0 }
      }
      acc[item.name].total += item.value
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
        title="Assinaturas por Estado"
        description="Distribuição dos planos activos, pendentes e cancelados"
        bodyClassName="flex h-80 flex-col justify-center"
      >
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={grouped}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" className='text-primary' fill='currentColor' radius={[8, 8, 0, 0]} barSize={50} />
          </BarChart>
        </ResponsiveContainer>
      </SectionCard>
    </motion.div>
  )
}