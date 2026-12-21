'use client'

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { ArrowDownNarrowWideIcon, ArrowLeftRight, ArrowUpDown, BikeIcon, Box, MoreHorizontal } from "lucide-react"
import { useStock } from "@/store"
import { useMemo } from "react"
import { IStockDelivery } from "@/types/deliveryStock"
import { StockTableSkeleton } from "@/app/(dashboard)/products/components/StockTableSkeleton"
import { Button } from "@/components/ui/button"
import { useDeliveryStock } from "@/store/stock/useDeliveryStockModal"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { useRouter } from "next/navigation"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { formatCurrency } from "@/lib/utils"

type Props = {
    stock: IStockDelivery[]
}

export function DeliveryStockTable({ stock }: Props) {
    const { loading } = useStock()
    const { OpenModal } = useDeliveryStock()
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
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Entregador</TableHead>
                                <TableHead className=''>Produto</TableHead>
                                <TableHead className=''>Qtd</TableHead>
                                <TableHead className=''>Lot</TableHead>
                                <TableHead className=''>Valor</TableHead>
                                <TableHead className={`not-sm:hidden`}>Acção</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody className={``}>
                            {FilteredTx?.map((tx, i) => {
                                const valor = tx.quantityRemaining * (tx.salePrice||0)
                                return (
                                    <TableRow key={tx.deliveryManId} className={`${Number.isInteger(i / 2) ? '' : 'bg-border/35'}`}>
                                        {/* Data */}
                                        <TableCell>{tx.deliveryMan?.name}</TableCell>
                                        <TableCell>{tx.product?.name}</TableCell>
                                        <TableCell > <Badge variant={'outline'}>{tx.quantityRemaining}</Badge> </TableCell>

                                        {/* Category */}
                                        <TableCell > <Badge variant={'outline'}>{`#${tx.lotId?.substring(0,8)}`}</Badge> </TableCell>

                                        {/* Valor */}
                                        <TableCell className={`text-center`}>{formatCurrency(valor)}</TableCell>



                                        {/* Menu dropdown */}
                                        <TableCell>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent>
                                                    {/* <Separator /> */}
                                                    <DropdownMenuItem onClick={() => { OpenModal('TRANSFER', tx) }}><ArrowLeftRight /> Transferir</DropdownMenuItem>
                                                    <DropdownMenuItem onClick={() => { OpenModal('RETURN', tx) }}><ArrowUpDown /> Devolver</DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                )
                            })}
                        </TableBody>
                    </Table>
                )}
            </motion.div>
        </>
    )
}