'use client'

import { formatDate, formatDateNotTime } from '@/lib/utils'
import { useFinance } from '@/store'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"


interface ILine {
    date: string,
    entrada: number,
    saida: number,
    pendente: number,
}


export const GraphycLine = () => {
    const [hoveringDataKey, setHoveringDataKey] = useState(null)
    const { KPI } = useFinance()
    const [data, setData] = useState<ILine[]>([])

    let pvOpacity = 1
    let uvOpacity = 0.7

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
        if (KPI?.dataLine) {
            setData(KPI.dataLine)
        }
    }, [KPI])

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl shadow flex flex-col justify-center border  bg-cyan-700/5 p-4"
        >

            <ResponsiveContainer width="100%" height={450}>
                <LineChart
                    width={500}
                    height={300}
                    data={data}

                    margin={{
                        top: 5,
                        right: 30,
                        left: 20,
                        bottom: 5,
                    }}
                >
                    <CartesianGrid strokeDasharray="5 5" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip labelStyle={{ color: '#8884d8' }}  />

                    <Legend onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} />

                    <Line type="monotoneY" dataKey="entrada" strokeOpacity={pvOpacity} stroke="#1a498f" activeDot={{ r: 8 }} />
                    <Line type="monotoneY" dataKey="saida" strokeOpacity={uvOpacity} stroke="#e7000b" />
                    <Line type="monotoneY" dataKey="pendente" strokeOpacity={pvOpacity} stroke="#fe9a00" />
                </LineChart>
            </ResponsiveContainer>

            {/* <p className="text-muted-foreground text-sm text-center my-4 py-4">Nota: este grafíco representa o total de registro por mês!
                <br /> Passa o mouse para ver a legenda.
            </p> */}
        </motion.div>
    )
}