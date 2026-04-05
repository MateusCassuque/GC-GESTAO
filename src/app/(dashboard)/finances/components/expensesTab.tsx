'use client'

import { motion } from "framer-motion"
import { StockTableSkeleton } from "../../products/components/StockTableSkeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Badge } from "@/components/ui/badge"
import { Boxes, ChartBarDecreasing, FileText, Filter, ListFilter } from "lucide-react"
import { useFinance } from "@/store"
import { formatCurrency, formatDate, formatDateNotTime } from "@/lib/utils"
import { SelectWithIcon } from "@/components/lib"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Controller, useForm } from "react-hook-form"
import { useMemo } from "react"
import { IDespesas } from "@/types"
import { DownloadList } from "@/components/shared/download"
import { handleExport } from "@/hooks/export"

interface props {
    despesas: IDespesas[]
}

export const DespesasTab: React.FC<props> = ({ despesas }) => {
    const { loading } = useFinance()

    const form = useForm({
        defaultValues: {
            categorias: '',
            date: undefined
        }
    })

    const categorias = new Set(
        despesas.flatMap(e => e.category || [])
    )

    const formCategoria = form.watch('categorias')
    const formDate = form.watch('date')

    const FilteredTx = useMemo(() => {
        return despesas.filter(l => {
            const dt = (formDate) ? formatDateNotTime(l.createdAt) === formatDateNotTime(formDate) : true
            const ctg = (formCategoria && formCategoria != ' ') ? l.category === formCategoria : true

            return ctg && dt
        })
    }, [formCategoria, formDate, despesas])

    return (
        <>
            {/* Filtros */}
            <div className="sm:flex sm:justify-between mt-12 mb-5">
                <div className="space-y-3 my-5 flex items-center gap-4">

                    <div className="">
                        <Controller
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
                        />
                    </div>

                    <DownloadList
                        onCSV={() => { handleExport('csv', 'expenses', FilteredTx) }}
                        onEXCEL={() => { handleExport('excel', 'expenses', FilteredTx) }}
                        onPDF={() => { handleExport('pdf', 'expenses', FilteredTx) }}
                    />
                </div>

                <div className="sm:flex grid grid-cols-2 gap-4">
                    {/* Filtrar Categorias */}

                    <Controller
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
                    />
                </div>

            </div>

            {/* Tabela */}
            <motion.div layout>
                {loading ? <StockTableSkeleton rows={5} /> : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Data</TableHead>
                                <TableHead className="text-center">Valor</TableHead>
                                <TableHead className=''>Categória</TableHead>
                                <TableHead className={`not-sm:hidden`}>Descrição</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {FilteredTx?.map(tx => (
                                <TableRow key={tx.id}>
                                    {/* Data */}
                                    <TableCell>{formatDate(tx.createdAt)}</TableCell>

                                    {/* Valor */}
                                    <TableCell className={`text-center ${tx.amount ? 'text-red-500' : ''}`}>- {formatCurrency(tx.amount)}</TableCell>

                                    {/* Category */}
                                    <TableCell > <Badge variant={'outline'}>{tx.category}</Badge> </TableCell>


                                    {/* note */}
                                    <TableCell className={`not-sm:hidden`}>
                                        {tx.note}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
            </motion.div>
        </>
    )
}