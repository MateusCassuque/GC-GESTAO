'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { motion } from 'framer-motion';

interface StatusPieChartProps {
    data: Array<{ status: string; _count: number }>;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AA336A'];
// const COLORS = ["#16a34a", "#facc15", "#ef4444", '#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AA336A']

export function StatusPieChart({ data }: StatusPieChartProps) {
    const chartData = data.map((item) => ({
        name: item.status,
        value: item._count,
    }));

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl shadow border bg-card p-4"
        >
            <h3 className="mb-4 text-lg font-semibold">Pedidos por Status</h3>
            <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                    <Pie
                        data={chartData}
                        // cx="50%"
                        // cy="50%"
                        // labelLine={true}
                        // outerRadius={80}
                        // fill="#8884d8"
                        dataKey="value"
                        label
                        // ={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </motion.div>
    );
}