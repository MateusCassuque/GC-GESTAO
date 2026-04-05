'use client'

import { motion } from "framer-motion"
import { StockTableSkeleton } from "../../products/components/StockTableSkeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Badge } from "@/components/ui/badge"
import { ArrowUpNarrowWideIcon, Boxes, ChartBarDecreasing, Eye, FileText, Filter, ListFilter, MoreHorizontal } from "lucide-react"
import { useFinance } from "@/store"
import { formatCurrency, formatDate, formatDateNotTime } from "@/lib/utils"
import { SelectWithIcon } from "@/components/lib"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Controller, useForm } from "react-hook-form"
import { useMemo } from "react"
import { ITransaction } from "@/types"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useTransactionsModal } from "./modalTransactions/useModal"
import { useRouter } from "next/navigation"
import { DownloadList } from "@/components/shared/download"
import { handleExport } from "@/hooks/export"

interface props {
    ledger: ITransaction[]
}

export const TransationsTab: React.FC<props> = ({ ledger }) => {
    const { loading } = useFinance()
    const { openModal } = useTransactionsModal()
    const { push } = useRouter()
    const form = useForm({
        defaultValues: {
            categorias: '',
            status: '',
            type: '',
            date: undefined
        }
    })

    const categorias = new Set(
        ledger.flatMap(e => e.category || [])
    )

    const tipos = new Set(
        ledger.flatMap(e => e.type || [])
    )

    const status = new Set(
        ledger.flatMap(e => e.status || [])
    )

    const formCategoria = form.watch('categorias')
    const formStatus = form.watch('status')
    const formType = form.watch('type')
    const formDate = form.watch('date')

    const FilteredTx = useMemo(() => {
        return ledger.filter(l => {
            const dt = (formDate) ? formatDateNotTime(l.createdAt) === formatDateNotTime(formDate) : true
            const ctg = (formCategoria && formCategoria != ' ') ? l.category === formCategoria : true
            const st = (formStatus && formStatus != ' ') ? l.status === formStatus : true
            const tp = (formType && formType != ' ') ? l.type === formType : true

            return ctg && st && tp && dt
        })
    }, [formCategoria, formStatus, formType, formDate, ledger])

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
                        onCSV={() => { handleExport('csv', 'transactions', FilteredTx) }}
                        onEXCEL={() => { handleExport('excel', 'transactions', FilteredTx) }}
                        onPDF={() => { handleExport('pdf', 'transactions', FilteredTx) }}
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

                    {/* Filtrar Tipos */}
                    <Controller
                        name="type"
                        control={form.control}
                        render={({ field }) => (
                            <SelectWithIcon
                                icon={Filter}
                                notPrimary
                                onChange={field.onChange}
                                options={[...tipos].map(e => {
                                    return {
                                        label: e,
                                        value: e
                                    }
                                })}
                                placeholder="Tipo"
                                startOption="Mostrar todos"
                                value={field.value}
                                not_edit
                            />
                        )}
                    />

                    {/* Filtrar Status */}
                    <Controller
                        name="status"
                        control={form.control}
                        render={({ field }) => (
                            <SelectWithIcon
                                icon={ListFilter}
                                notPrimary
                                onChange={field.onChange}
                                options={[...status].map(e => {
                                    return {
                                        label: e,
                                        value: e
                                    }
                                })}
                                placeholder="Status"
                                startOption="Mostrar Todos"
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
                                <TableHead className='not-sm:hidden'>Categória</TableHead>
                                <TableHead>Tipo</TableHead>
                                <TableHead className='not-sm:hidden'>Status</TableHead>
                                <TableHead>Descrição</TableHead>
                                <TableHead>Acção</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {FilteredTx?.map(tx => (
                                <TableRow key={tx.id}>
                                    {/* Data */}
                                    <TableCell>{formatDate(tx.createdAt)}</TableCell>

                                    {/* Valor */}
                                    <TableCell className={`text-center ${tx.amount < 0 ? 'text-red-500' : ''}`}>{formatCurrency(tx.amount)}</TableCell>

                                    {/* Category */}
                                    <TableCell className={`not-sm:hidden`}>{tx.category}</TableCell>

                                    {/* Type */}
                                    <TableCell>
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <Badge variant={tx.type === 'ENTRADA' ? 'outline' : 'destructive'}>
                                                    {tx.type}
                                                </Badge>
                                            </TooltipTrigger>
                                            <TooltipContent>{tx.description}</TooltipContent>
                                        </Tooltip>
                                    </TableCell>

                                    {/* Status */}
                                    <TableCell className='not-sm:hidden'>
                                        <Badge variant={tx.status === 'REALIZADA' ? 'outline' : 'secondary'}>
                                            {tx.status}
                                        </Badge>
                                    </TableCell>

                                    {/* Descriptions */}
                                    <TableCell>
                                        {tx.description}
                                    </TableCell>

                                    {/* Menu dropdown */}
                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" className="h-8 w-8 p-0">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuLabel>Menu</DropdownMenuLabel>
                                                <Separator />
                                                <DropdownMenuItem onClick={() => push(`/orders/${tx.orderId}`)}><Eye /> Detalhes</DropdownMenuItem>
                                                {/* <DropdownMenuItem onClick={() => OpenModal('EDIT', [], product)}><FileText /> Editar</DropdownMenuItem> */}
                                                {tx.status === 'PENDENTE' && tx.order?.status === 'ENTREGUE' ?
                                                    <DropdownMenuItem onClick={() => openModal('AUTORIZAR', undefined, undefined, [tx.id])}>
                                                        <ArrowUpNarrowWideIcon /> Confirmar Pagamento
                                                    </DropdownMenuItem> : undefined}
                                                {/* <DropdownMenuItem
                                                    onClick={() => handleToggleActive(product)}
                                                    disabled={isLoading}
                                                >
                                                    <ShieldClose />
                                                    {isLoading ? 'Carregando...' : product.isActive ? 'Desativar' : 'Ativar'}
                                                </DropdownMenuItem> */}
                                            </DropdownMenuContent>
                                        </DropdownMenu>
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