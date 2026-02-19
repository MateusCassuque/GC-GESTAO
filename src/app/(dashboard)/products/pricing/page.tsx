'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

type ProductInput = {
    name: string
    unitCost: number
    quantity: number
    marketingCost: number
    shippingCost: number
    taxes: number
    otherCosts?: number
    markupPercent?: number
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AA00FF']

export default function PricingModal() {
    const [input, setInput] = useState<ProductInput>({
        name: 'Produto Teste',
        unitCost: 100,
        quantity: 10,
        marketingCost: 20,
        shippingCost: 15,
        taxes: 10,
        otherCosts: 5,
        markupPercent: 25
    })

    const [result, setResult] = useState<any>(null)

    const handleChange = (key: keyof ProductInput, value: string) => {
        setInput(prev => ({ ...prev, [key]: key === 'name' ? value : parseFloat(value) }))
    }

    const calculatePricing = (data: ProductInput) => {
        const other = data.otherCosts || 0
        const totalUnitCost = data.unitCost + data.marketingCost + data.shippingCost + data.taxes + other
        const totalCost = totalUnitCost * data.quantity
        const priceWithMarkup = totalUnitCost * (1 + (data.markupPercent || 0) / 100)
        const profitPerUnit = priceWithMarkup - totalUnitCost
        const totalProfit = profitPerUnit * data.quantity
        const profitMargin = (profitPerUnit / priceWithMarkup) * 100
        const breakEvenUnits = totalCost / priceWithMarkup

        return {
            productName: data.name,
            totalUnitCost,
            totalCost,
            priceWithMarkup,
            profitPerUnit,
            totalProfit,
            profitMargin,
            breakEvenUnits
        }
    }

    const handleCalculate = () => {
        const res = calculatePricing(input)
        setResult(res)
    }

    const pieData = result ? [
        { name: 'Custo Unitário', value: input.unitCost },
        { name: 'Marketing', value: input.marketingCost },
        { name: 'Frete', value: input.shippingCost },
        { name: 'Impostos/Taxas', value: input.taxes },
        { name: 'Outros', value: input.otherCosts || 0 }
    ] : []

    return (
        <Card className="w-full max-w-4xl  mb-20 mx-4 border-0">
            <CardHeader>
                <CardTitle>💰 Precificação e Viabilização de Produto</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">
                {/* Inputs */}
                <div className="space-y-4">
                    <Input placeholder="Nome do Produto" value={input.name} onChange={e => handleChange('name', e.target.value)} />
                    <Input type="number" placeholder="Custo Unitário" value={input.unitCost} onChange={e => handleChange('unitCost', e.target.value)} />
                    <Input type="number" placeholder="Quantidade" value={input.quantity} onChange={e => handleChange('quantity', e.target.value)} />
                    <Input type="number" placeholder="Custo Marketing" value={input.marketingCost} onChange={e => handleChange('marketingCost', e.target.value)} />
                    <Input type="number" placeholder="Custo Frete" value={input.shippingCost} onChange={e => handleChange('shippingCost', e.target.value)} />
                    <Input type="number" placeholder="Imposto / Taxas" value={input.taxes} onChange={e => handleChange('taxes', e.target.value)} />
                    <Input type="number" placeholder="Outros Custos" value={input.otherCosts} onChange={e => handleChange('otherCosts', e.target.value)} />
                    <Input type="number" placeholder="Markup (%)" value={input.markupPercent} onChange={e => handleChange('markupPercent', e.target.value)} />
                    <Button onClick={handleCalculate} className="w-full mt-2">Calcular</Button>
                </div>

                {/* Result */}
                {result && (
                    <div className="space-y-4">
                        <Card className="p-4 bg-gray-50 dark:bg-gray-800">
                            <h3 className="text-lg font-bold">{result.productName}</h3>
                            <p>Custo Unitário Total: {result.totalUnitCost.toFixed(2)}</p>
                            <p>Custo Total do Lote: {result.totalCost.toFixed(2)}</p>
                            <p>Preço Sugerido: {result.priceWithMarkup.toFixed(2)}</p>
                            <p>Lucro por Unidade: {result.profitPerUnit.toFixed(2)}</p>
                            <p>Lucro Total: {result.totalProfit.toFixed(2)}</p>
                            <p>Margem de Lucro: {result.profitMargin.toFixed(2)}%</p>
                            <p>Break-even: {result.breakEvenUnits.toFixed(1)} unidades</p>
                        </Card>

                        {/* Gráfico */}
                        <ResponsiveContainer width="100%" height={250}>
                            <PieChart>
                                <Pie data={pieData} dataKey="value" nameKey="name" label>
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}