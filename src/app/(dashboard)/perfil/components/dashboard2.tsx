// 'use client'

// import { useEffect, useState } from 'react'
// import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Bar, BarChart } from "recharts"



// import { useDashboardStore } from '@/store/dashboard-store'
// import KpiCard from './kpi-card'



// export default function DashboardPage() {
//     const { kpis, loading, fetchKpis } = useDashboardStore()
//     const [monthFilter, setMonthFilter] = useState('Jun')

//     useEffect(() => {
//         fetchKpis()
//     }, [fetchKpis])

//     const lineData = {
//         labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
//         datasets: [
//             {
//                 label: 'Receita (Kz)',
//                 data: [500000, 700000, 1200000, 800000, 1400000, 1600000],
//                 borderColor: '#6366F1',
//                 backgroundColor: 'rgba(99, 102, 241, 0.1)',
//                 tension: 0.4
//             }
//         ]
//     }

//     const barData = {
//         labels: ['Pedidos', 'Clientes'],
//         datasets: [
//             {
//                 label: 'Quantidade',
//                 data: [kpis?.pedidos ?? 0, kpis?.clientes ?? 0],
//                 backgroundColor: ['#6366F1', '#EC4899']
//             }
//         ]
//     }

//     return (
//         <section className="space-y-6">
//             <h1 className="text-2xl font-semibold">Dashboard</h1>

//             {/* KPIs */}
//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
//                 <KpiCard label="Pedidos" value={kpis?.pedidos.toString()} loading={loading} />
//                 <KpiCard label="Clientes" value={kpis?.clientes.toString()} loading={loading} />
//                 <KpiCard label="Receita" value={`Kz ${kpis?.receita.toLocaleString()}`} loading={loading} />
//                 <KpiCard label="Taxa de sucesso" value={`${kpis?.taxaSucesso}%`} loading={loading} />
//             </div>

//             {/* Filtro */}
//             <div className="flex items-center gap-4">
//                 <span className="font-medium">Filtrar mês:</span>
//                 <select
//                     value={monthFilter}
//                     onChange={(e) => setMonthFilter(e.target.value)}
//                     className="rounded border bg-background px-2 py-1"
//                 >
//                     {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((m) => (
//                         <option key={m} value={m}>{m}</option>
//                     ))}
//                 </select>
//             </div>

//             {/* Gráficos */}
//             <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
//                 <div className="rounded-xl border bg-card p-4">
//                     <h2 className="text-lg font-medium mb-4">Receita Mensal</h2>
//                     <Line data={lineData} />
//                 </div>

//                 <div className="rounded-xl border bg-card p-4">
//                     <h2 className="text-lg font-medium mb-4">Pedidos x Clientes</h2>
//                     {/* <Bar data={barData} /> */}
//                 </div>

//                 <ResponsiveContainer width="100%" height={350}>
//                     <LineChart
//                         width={500}
//                         height={300}
//                         data={lineData}

//                         margin={{
//                             top: 5,
//                             right: 30,
//                             left: 20,
//                             bottom: 5,
//                         }}
//                     >
//                         <CartesianGrid strokeDasharray="3 3" />
//                         <XAxis dataKey="month" />
//                         <YAxis />
//                         <Tooltip labelStyle={{ color: '#8884d8' }} />
//                         <Legend onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} />
//                         <Line type="monotoneY" dataKey="total" strokeOpacity={pvOpacity} stroke="#fe6c01" activeDot={{ r: 8 }} />
//                         <Line type="monotoneY" dataKey="jobs" strokeOpacity={uvOpacity} stroke="#82ca9d" />
//                     </LineChart>
//                 </ResponsiveContainer>
//             </div>
//         </section>
//     )
// }