'use client'

import { useEffect, useState } from 'react'
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { useGrafyc } from '@/store'



export const GraphycUser = () => {
  const { dataUserGraphyc, fetchUserGrafyc } = useGrafyc()
  const [hoveringDataKey, setHoveringDataKey] = useState(null)


  let pvOpacity = 1
  let uvOpacity = 1

  if (hoveringDataKey === 'total') {
    pvOpacity = 0.5
  }

  // if (hoveringDataKey === 'pv') {
  //   uvOpacity = 0.5
  // }

  const handleMouseEnter = (payload: any) => {
    setHoveringDataKey(payload.dataKey)
  }

  const handleMouseLeave = () => {
    setHoveringDataKey(null)
  }

  useEffect(() => {
    fetchUserGrafyc()
  }, [])

  return (
    <div className="px-6 mb-15 mt-6">
      <ResponsiveContainer width="100%" height={350}>
        <LineChart
          width={500}
          height={300}
          data={dataUserGraphyc}

          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip labelStyle={{ color: '#8884d8' }} />
          <Legend onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} />
          <Line type="monotoneY" dataKey="total" strokeOpacity={pvOpacity} stroke="#fe6c01" activeDot={{ r: 8 }} />
          {/* <Line type="monotone" dataKey="uv" strokeOpacity={uvOpacity} stroke="#82ca9d" /> */}
        </LineChart>
      </ResponsiveContainer>

      <p className="text-muted-foreground text-sm text-center my-4 py-4">Nota: este grafíco representa o total de registro por mês!
        <br /> Passa o mouse para ver a legenda.
      </p>
    </div>
  )
}