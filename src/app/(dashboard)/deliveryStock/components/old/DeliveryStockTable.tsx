'use client'

import { motion } from "framer-motion"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Badge } from "@/components/ui/badge"
import { Boxes, ChartBarDecreasing, Eye, FilePen, FileText, Filter, ListFilter, MoreHorizontal, ShieldClose, Wallet2 } from "lucide-react"
import { useFinance, useStock } from "@/store"
import { formatCurrency, formatDate, formatDateNotTime } from "@/lib/utils"
import { SelectWithIcon } from "@/components/lib"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Controller, useForm } from "react-hook-form"
import { useMemo } from "react"
import { IDespesas } from "@/types"
import { IStockDelivery } from "@/types/deliveryStock"
import { StockTableSkeleton } from "@/app/(dashboard)/products/components/StockTableSkeleton"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useDeliveryStock } from "@/store/stock/useDeliveryStockModal"

type Props = {
    stock: IStockDelivery[]
}

export function DeliveryStockTable({ stock }: Props) {
    const { loading } = useStock()
    const { OpenModal } = useDeliveryStock()


    // const { loading } = useFinance()

    // const form = useForm({
    //     defaultValues: {
    //         categorias: '',
    //         date: undefined
    //     }
    // })

    // const categorias = new Set(
    //     despesas.flatMap(e => e.category || [])
    // )

    // const formCategoria = form.watch('categorias')
    // const formDate = form.watch('date')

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
            <div className="sm:flex sm:justify-between mt-12 mb-5">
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

                <div className="sm:flex grid grid-cols-2 gap-4">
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
            <motion.div layout className="mb-20">
                {loading ? <StockTableSkeleton rows={5} /> : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Entregador</TableHead>
                                <TableHead className=''>Produto</TableHead>
                                <TableHead className=''>Qtd</TableHead>
                                <TableHead className=''>Lote</TableHead>
                                <TableHead className="text-center">Valor</TableHead>
                                {/* <TableHead className={`not-sm:hidden`}>Acção</TableHead> */}
                            </TableRow>
                        </TableHeader>
                        <TableBody className={``}>
                            {FilteredTx?.map((tx, i) => {
                                const valor = (tx.quantityRemaining || 0) * (tx.salePrice || 0)
                                return (
                                    <TableRow key={tx.id} className={`${Number.isInteger(i / 2) ? '' : 'bg-border/35'}`}>
                                        {/* Data */}
                                        <TableCell>{tx.deliveryMan?.name}</TableCell>
                                        <TableCell>{tx.product?.name}</TableCell>
                                        <TableCell > <Badge variant={'outline'}>{tx.quantityRemaining}</Badge> </TableCell>

                                        {/* Category */}
                                        <TableCell > <Badge variant={'outline'}>{`#${tx.lotId?.substring(0, 7)}`}</Badge> </TableCell>

                                        {/* Valor */}
                                        <TableCell className={`text-center ${valor <= 0 ? 'text-red-500' : ''}`}>{formatCurrency(valor)}</TableCell>



                                        {/* Menu dropdown */}
                                        <TableCell>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent>
                                                    {/* <DropdownMenuItem onClick={() => { }}><Wallet2 /> Vender</DropdownMenuItem>
                                                    <Separator /> */}
                                                    <DropdownMenuItem onClick={() => { OpenModal('TRANSFER', tx) }}><FileText /> Transferir</DropdownMenuItem>
                                                    <DropdownMenuItem onClick={() => { OpenModal('RETURN', tx) }}><FilePen /> Devolver</DropdownMenuItem>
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