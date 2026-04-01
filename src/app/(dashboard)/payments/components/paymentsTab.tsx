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
import { IPayment } from "@/types"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useTransactionsModal } from "./modalTransactions/useModal"
import { useRouter } from "next/navigation"

interface props {
    ledger: IPayment[]
}

export const PaymentsTab: React.FC<props> = ({ ledger }) => {
    const { loading } = useFinance()
    const { openModal } = useTransactionsModal()
    const { push } = useRouter()

    const form = useForm({
        defaultValues: {
            status: '',
            date: undefined
        }
    })

    const status = new Set(
        ledger.flatMap(e => e.status || [])
    )

    const formStatus = form.watch('status')
    const formDate = form.watch('date')

    const FilteredTx = useMemo(() => {
        return ledger.filter(l => {
            const dt = (formDate) ? formatDateNotTime(l.createdAt) === formatDateNotTime(formDate) : true
            const st = (formStatus && formStatus != ' ') ? l.status === formStatus : true

            return st && dt
        })
    }, [formStatus, formDate, ledger])

    return (
        <>
            {/* Filtros */}
            <div className="sm:flex sm:justify-between mt-12 mb-5">
                <div className="space-y-3">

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

                <div className="sm:flex grid grid-cols-2 gap-4">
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
                                <TableHead>Loja</TableHead>
                                <TableHead className='not-sm:hidden'>Status</TableHead>
                                <TableHead>Ref</TableHead>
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
                                    <TableCell className={`not-sm:hidden`}>{tx.store?.name}</TableCell>

                                    {/* Status */}
                                    <TableCell className='not-sm:hidden'>
                                        <Badge variant={tx.status === 'PENDING' ? 'secondary' : tx.status === 'CONFIRMED' ? 'outline' : 'destructive'}>
                                            {tx.status}
                                        </Badge>
                                    </TableCell>

                                    {/* Descriptions */}
                                    <TableCell>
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
                                                <DropdownMenuLabel>Menu</DropdownMenuLabel>
                                                <Separator />
                                                {/* <DropdownMenuItem onClick={() => push(`/orders/${tx.orderId}`)}><Eye /> Detalhes</DropdownMenuItem> */}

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