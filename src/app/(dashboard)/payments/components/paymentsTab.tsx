'use client'

import { motion } from "framer-motion"
import { StockTableSkeleton } from "../../products/components/StockTableSkeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Check, Eye, LayoutDashboard, ListFilter, Loader2, MoreHorizontal, Search, Trash2 } from "lucide-react"
import { useFinance } from "@/store"
import { formatCurrency, formatDate, formatDateNotTime } from "@/lib/utils"
import { InputWithIcon, SelectWithIcon } from "@/components/lib"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Controller, useForm } from "react-hook-form"
import { useMemo } from "react"
import { IPayment } from "@/types"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useRouter } from "next/navigation"
import { usePayments } from "@/store/plan"
import { DownloadList } from "@/components/shared/download"
import { handleExport } from "@/hooks/export"

interface props {
    ledger: IPayment[]
}

export const PaymentsTab: React.FC<props> = ({ ledger }) => {
    const { loading } = useFinance()
    const { push } = useRouter()
    const { paymentAprove, paymentReject, isSaving } = usePayments()

    const form = useForm({
        defaultValues: {
            status: '',
            date: undefined,
            name: ''
        }
    })

    const status = new Set(
        ledger.flatMap(e => e.status || [])
    )

    const formStatus = form.watch('status')
    const formDate = form.watch('date')
    const loja = form.watch('name')

    const FilteredTx = useMemo(() => {
        return ledger.filter(l => {
            const dt = (formDate) ? formatDateNotTime(l.createdAt) === formatDateNotTime(formDate) : true
            const st = (formStatus && formStatus != ' ') ? l.status === formStatus : true
            const lj = loja ? l.store?.name.toLowerCase().includes(loja.toLowerCase()) : true

            return lj && st && dt
        })
    }, [formStatus, formDate, loja, ledger])

    return (
        <>
            {/* Filtros */}
            <div className="mt-12 mb-5 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                    <div className="min-w-0 w-full sm:w-auto">
                        <Controller
                            name="name"
                            control={form.control}
                            render={({ field }) => (
                                <InputWithIcon
                                    icon={Search}
                                    not_edit
                                    {...field}
                                    placeholder="Filtrar por Loja"
                                    className="w-full sm:w-96 sm:min-w-0"
                                />

                            )}
                        />
                    </div>

                    <div className="flex w-full flex-wrap items-center justify-end gap-2 sm:w-auto">
                        <DownloadList
                            onCSV={() => { handleExport('csv', 'payments', FilteredTx) }}
                            onEXCEL={() => { handleExport('excel', 'payments', FilteredTx) }}
                            onPDF={() => { handleExport('pdf', 'payments', FilteredTx) }}
                        />
                    </div>

                </div>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                    <Controller
                        name="date"
                        control={form.control}
                        render={({ field }) => (
                            <div className="flex flex-col gap-1 justify-center sm:items-center">
                                <Label>Filtrar por Data</Label>
                                <Input
                                    {...field}
                                    className="w-full sm:w-auto"
                                    type="date"
                                />
                            </div>
                        )}
                    />

                    {/* Filtrar Status */}
                    <Controller
                        name="status"
                        control={form.control}
                        render={({ field }) => (
                            <div className="flex flex-col gap-1 justify-center sm:items-center">
                                <Label>Filtrar por Estado</Label>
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
                            </div>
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
                                <TableHead>Loja</TableHead>
                                <TableHead className='not-sm:hidden'>Status</TableHead>
                                <TableHead className='not-sm:hidden'>Ref</TableHead>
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
                                    <TableCell className={``}>{tx.store?.name}</TableCell>

                                    {/* Status */}
                                    <TableCell className='not-sm:hidden'>
                                        <Badge variant={tx.status === 'PENDING' ? 'secondary' : tx.status === 'CONFIRMED' ? 'outline' : 'destructive'}>
                                            {tx.status}
                                        </Badge>
                                    </TableCell>

                                    {/* Descriptions */}
                                    <TableCell className='not-sm:hidden'>
                                        {tx.reference}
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
                                                <DropdownMenuLabel className="flex flex-wrap items-center gap-4">
                                                    <LayoutDashboard className="w-4 h-4" />Menu
                                                </DropdownMenuLabel>
                                                <Separator />

                                                <DropdownMenuItem disabled={isSaving}
                                                    className="flex flex-wrap items-center gap-4"
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        e.preventDefault()
                                                        push(`/payments/${tx.id}`)
                                                    }}>
                                                    <Eye /> Detalhes
                                                </DropdownMenuItem>

                                                {(tx.status === 'PENDING' || tx.status === 'FAILED') ?
                                                    <DropdownMenuItem disabled={isSaving}
                                                        className="flex flex-wrap items-center gap-4 text-green-700"
                                                        onClick={async (e) => {
                                                            e.stopPropagation()
                                                            e.preventDefault()
                                                            paymentAprove(tx.id)
                                                        }}>
                                                        {isSaving ? <Loader2 className="animate-spin" /> : <Check className="text-current" />}
                                                        Confirmar
                                                    </DropdownMenuItem> : null
                                                }

                                                {tx.status === 'PENDING' ?
                                                    <DropdownMenuItem disabled={isSaving}
                                                        className="flex flex-wrap items-center gap-4 text-red-500"
                                                        onClick={async (e) => {
                                                            e.stopPropagation()
                                                            e.preventDefault()
                                                            paymentReject(tx.id)
                                                        }}>
                                                        {isSaving ? <Loader2 className="animate-spin" /> : <Trash2 className="text-current" />}
                                                        Recusar
                                                    </DropdownMenuItem> : null
                                                }

                                                {/* <DropdownMenuItem onClick={() => OpenModal('EDIT', [], product)}><FileText /> Editar</DropdownMenuItem> */}

                                                {/* {tx.status === 'PENDENTE' && tx.order?.status === 'ENTREGUE' ?
                                                    <DropdownMenuItem onClick={() => openModal('AUTORIZAR', undefined, undefined, [tx.id])}>
                                                        <ArrowUpNarrowWideIcon /> Confirmar Pagamento
                                                    </DropdownMenuItem> : undefined} */}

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