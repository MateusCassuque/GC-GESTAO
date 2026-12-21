'use client'

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { ArrowDownNarrowWideIcon, BikeIcon, Box, ChevronRight } from "lucide-react"
import { useStock } from "@/store"
import { useMemo } from "react"
import { IStockList } from "@/types/deliveryStock"
import { StockTableSkeleton } from "@/app/(dashboard)/products/components/StockTableSkeleton"
import { Button } from "@/components/ui/button"
import { useDeliveryStock } from "@/store/stock/useDeliveryStockModal"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { useRouter } from "next/navigation"
import { formatCurrency } from "@/lib/utils"
import { DeliveryStockCard } from "./DeliveryCard"

type Props = {
    stock: IStockList[]
}

export function DeliveryStockCards({ stock }: Props) {
    const { loading } = useStock()
    const { push } = useRouter()

    const FilteredTx = useMemo(() => {
        // return despesas.filter(l => {
        //     const dt = (formDate) ? formatDateNotTime(l.createdAt) === formatDateNotTime(formDate) : true
        //     const ctg = (formCategoria && formCategoria != ' ') ? l.category === formCategoria : true

        //     return ctg && dt
        // })
        return stock
    }, [stock])

    return (
        <>
            {/* Filtros */}
            <div className="mb-5 mt-8 flex flex-col gap-4 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-3">

                    {/* <Controller
                        name="date"
                        control={form.control}
                        render={({ field }) => (
                            <>
                                <Label>Filtrar por Data</Label>
                                <Input
                                    {...field}
                                    className="w-fit"
                                    type="date"
                                />
                            </>
                        )}
                    /> */}
                </div>

                <div className="grid grid-cols-2 gap-4 sm:flex">
                    {/* Filtrar Categorias */}

                    {/* <Controller
                        name="categorias"
                        control={form.control}
                        render={({ field }) => (
                            <SelectWithIcon
                                icon={ChartBarDecreasing}
                                notPrimary
                                onChange={field.onChange}
                                options={[...categorias].map(e => {
                                    return {
                                        label: e,
                                        value: e
                                    }
                                })}
                                placeholder="Categória"
                                startOption="Motrar Todas"
                                value={field.value}
                                not_edit
                            />
                        )}
                    /> */}
                </div>

            </div>

            {/* Tabela */}
            <motion.div layout>
                {loading ? <StockTableSkeleton rows={5} /> : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {FilteredTx.map((tx) => {
                            return (
                                <DeliveryStockCard
                                    deliveryManId={tx.deliveryMan?.userId || ''}
                                    qtDevolvido={tx._sum.quantityReturned || 0}
                                    qtInicial={tx._sum.quantityAssigned || 0}
                                    qtVendido={tx._sum.quantitySold || 0}
                                    restante={tx._sum.quantityRemaining || 0}
                                    titulo={tx.deliveryMan?.name || ''}
                                    key={tx.deliveryManId}
                                    totalPendente={tx.totalPendente}
                                    onclick
                                />
                            )
                        })}
                    </div>
                )}
            </motion.div>
        </>
    )
}