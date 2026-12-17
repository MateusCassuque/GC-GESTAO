'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
    ArrowLeftRight,
    ChartBarDecreasing,
    CheckCircle2,
    Eye,
    Filter,
    ListFilter,
    MoreHorizontal,
    RotateCcw,
} from 'lucide-react'
import { useFinance } from '@/store'
import { cn, formatCurrency, formatDate, formatDateNotTime } from '@/lib/utils'
import { SectionCard } from '@/components/layout/SectionCard'
import { DownloadList } from '@/components/shared/download'
import { handleExport } from '@/hooks/export'
import { useTransactionsModal } from './modalTransactions/useModal'
import { FinanceFilterSelect } from './FinanceFilterSelect'
import { FinanceTableSkeleton } from './FinanceTableSkeleton'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Separator } from '@/components/ui/separator'
import { useRouter } from 'next/navigation'
import { ITransaction } from '@/types'

interface props {
    ledger: ITransaction[]
    title?: string
    emptyDescription?: string
}

export const TransationsTab: React.FC<props> = ({
    ledger,
    title = 'Movimentos',
    emptyDescription = 'Os movimentos financeiros aparecem aqui assim que forem registados.',
}) => {
    const { loading } = useFinance()
    const { openModal } = useTransactionsModal()
    const { push } = useRouter()

    const [categoria, setCategoria] = useState('')
    const [status, setStatus] = useState('')
    const [tipo, setTipo] = useState('')
    const [date, setDate] = useState('')

    const categorias = useMemo(
        () => Array.from(new Set(ledger.map((e) => e.category).filter(Boolean))).sort(),
        [ledger]
    )
    const tipos = useMemo(
        () => Array.from(new Set(ledger.map((e) => e.type).filter(Boolean))).sort(),
        [ledger]
    )
    const statusOptions = useMemo(
        () => Array.from(new Set(ledger.map((e) => e.status).filter(Boolean))).sort(),
        [ledger]
    )

    const filteredTx = useMemo(() => {
        return ledger.filter((l) => {
            const sameDate = date ? formatDateNotTime(l.createdAt) === formatDateNotTime(date) : true
            const sameCategory = categoria ? l.category === categoria : true
            const sameStatus = status ? l.status === status : true
            const sameType = tipo ? l.type === tipo : true

            return sameDate && sameCategory && sameStatus && sameType
        })
    }, [categoria, status, tipo, date, ledger])

    const hasFilters = Boolean(categoria || status || tipo || date)

    const clearFilters = () => {
        setCategoria('')
        setStatus('')
        setTipo('')
        setDate('')
    }

    return (
        <SectionCard
            title={title}
            description={`${filteredTx.length} de ${ledger.length} transações`}
            icon={ArrowLeftRight}
            actions={
                <DownloadList
                    onCSV={() => { handleExport('csv', 'transactions', filteredTx) }}
                    onEXCEL={() => { handleExport('excel', 'transactions', filteredTx) }}
                    onPDF={() => { handleExport('pdf', 'transactions', filteredTx) }}
                />
            }
            flush
        >
            {/* Filtros */}
            <div className="flex flex-col gap-3 border-b border-border/60 bg-muted/20 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                <div className="flex flex-wrap items-center gap-2">
                    <Input
                        type="date"
                        aria-label="Filtrar por data"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="h-9 w-full rounded-xl border-border/70 bg-background/70 text-sm shadow-none sm:w-[165px]"
                    />

                    <FinanceFilterSelect
                        icon={ChartBarDecreasing}
                        value={categoria}
                        onChange={setCategoria}
                        options={categorias.map((e) => ({ label: e, value: e }))}
                        placeholder="Categoria"
                        allLabel="Todas as categorias"
                        ariaLabel="Filtrar por categoria"
                    />

                    <FinanceFilterSelect
                        icon={Filter}
                        value={tipo}
                        onChange={setTipo}
                        options={tipos.map((e) => ({ label: e, value: e }))}
                        placeholder="Tipo"
                        allLabel="Todos os tipos"
                        ariaLabel="Filtrar por tipo"
                    />

                    <FinanceFilterSelect
                        icon={ListFilter}
                        value={status}
                        onChange={setStatus}
                        options={statusOptions.map((e) => ({ label: e, value: e }))}
                        placeholder="Status"
                        allLabel="Todos os estados"
                        ariaLabel="Filtrar por estado"
                    />
                </div>

                {hasFilters ? (
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={clearFilters}
                        className="h-9 w-fit rounded-xl text-muted-foreground hover:text-foreground"
                    >
                        <RotateCcw className="size-3.5" />
                        Limpar filtros
                    </Button>
                ) : null}
            </div>

            {/* Tabela */}
            {loading ? (
                <FinanceTableSkeleton variant="transactions" />
            ) : filteredTx.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-1.5 px-5 py-12 text-center">
                    <span className="flex size-11 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                        <ArrowLeftRight className="size-5" />
                    </span>
                    <p className="text-sm font-medium">
                        {hasFilters ? 'Nenhuma transação corresponde aos filtros' : 'Sem transações registadas'}
                    </p>
                    <p className="max-w-sm text-xs text-muted-foreground">
                        {hasFilters
                            ? 'Ajuste ou limpe os filtros para ver mais resultados.'
                            : emptyDescription}
                    </p>
                    {hasFilters ? (
                        <Button variant="outline" size="sm" onClick={clearFilters} className="mt-2 rounded-xl">
                            <RotateCcw className="size-3.5" />
                            Limpar filtros
                        </Button>
                    ) : null}
                </div>
            ) : (
                <motion.div layout className="w-full overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-transparent">
                                <TableHead className="pl-4 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground sm:pl-5">
                                    Data
                                </TableHead>
                                <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                                    Tipo
                                </TableHead>
                                <TableHead className="hidden text-[11px] font-semibold uppercase tracking-wider text-muted-foreground sm:table-cell">
                                    Categoria
                                </TableHead>
                                <TableHead className="hidden text-[11px] font-semibold uppercase tracking-wider text-muted-foreground md:table-cell">
                                    Descrição
                                </TableHead>
                                <TableHead className="hidden text-[11px] font-semibold uppercase tracking-wider text-muted-foreground sm:table-cell">
                                    Status
                                </TableHead>
                                <TableHead className="text-right text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                                    Valor
                                </TableHead>
                                <TableHead className="w-12 pr-4 text-right sm:pr-5">
                                    <span className="sr-only">Acções</span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredTx.map((tx) => {
                                const isIncome = tx.type === 'ENTRADA'
                                const isNegative = Number(tx.amount) < 0
                                const canConfirm = tx.status === 'PENDENTE' && tx.order?.status === 'ENTREGUE'
                                const hasActions = Boolean(tx.orderId) || canConfirm

                                return (
                                    <TableRow key={tx.id} className="transition-colors hover:bg-muted/30">
                                        {/* Data */}
                                        <TableCell className="whitespace-nowrap pl-4 text-sm text-muted-foreground sm:pl-5">
                                            {formatDate(tx.createdAt)}
                                        </TableCell>

                                        {/* Tipo */}
                                        <TableCell>
                                            <Badge
                                                variant="outline"
                                                className={cn(
                                                    'font-medium',
                                                    isIncome
                                                        ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                                                        : 'border-rose-500/20 bg-rose-500/10 text-rose-700 dark:text-rose-400'
                                                )}
                                            >
                                                {isIncome ? 'Entrada' : 'Saída'}
                                            </Badge>
                                        </TableCell>

                                        {/* Categoria */}
                                        <TableCell className="hidden sm:table-cell">
                                            <Badge variant="secondary" className="font-normal">
                                                {tx.category}
                                            </Badge>
                                        </TableCell>

                                        {/* Descrição */}
                                        <TableCell className="hidden md:table-cell">
                                            <Tooltip>
                                                <TooltipTrigger asChild>
                                                    <span className="block max-w-[220px] truncate text-sm text-muted-foreground">
                                                        {tx.description || '—'}
                                                    </span>
                                                </TooltipTrigger>
                                                {tx.description ? (
                                                    <TooltipContent className="max-w-xs">
                                                        {tx.description}
                                                    </TooltipContent>
                                                ) : null}
                                            </Tooltip>
                                        </TableCell>

                                        {/* Status */}
                                        <TableCell className="hidden sm:table-cell">
                                            <Badge
                                                variant="outline"
                                                className={cn(
                                                    'gap-1.5 font-medium',
                                                    tx.status === 'REALIZADA'
                                                        ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                                                        : 'border-amber-500/20 bg-amber-500/10 text-amber-700 dark:text-amber-400'
                                                )}
                                            >
                                                <span
                                                    className={cn(
                                                        'size-1.5 rounded-full',
                                                        tx.status === 'REALIZADA' ? 'bg-emerald-500' : 'bg-amber-500'
                                                    )}
                                                />
                                                {tx.status === 'REALIZADA'
                                                    ? 'Realizada'
                                                    : tx.status === 'PENDENTE'
                                                        ? 'Pendente'
                                                        : tx.status}
                                            </Badge>
                                        </TableCell>

                                        {/* Valor */}
                                        <TableCell
                                            className={cn(
                                                'whitespace-nowrap text-right text-sm font-semibold tabular-nums',
                                                isNegative
                                                    ? 'text-rose-600 dark:text-rose-400'
                                                    : 'text-emerald-600 dark:text-emerald-400'
                                            )}
                                        >
                                            {formatCurrency(tx.amount)}
                                        </TableCell>

                                        {/* Acções */}
                                        <TableCell className="pr-4 text-right sm:pr-5">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button
                                                        variant="ghost"
                                                        className="size-8 rounded-lg p-0"
                                                        aria-label="Acções da transação"
                                                    >
                                                        <MoreHorizontal className="size-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end" className="w-52 rounded-xl">
                                                    <DropdownMenuLabel className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                                                        Acções
                                                    </DropdownMenuLabel>
                                                    <Separator />
                                                    {tx.orderId ? (
                                                        <DropdownMenuItem
                                                            className="gap-2"
                                                            onClick={() => push(`/orders/${tx.orderId}`)}
                                                        >
                                                            <Eye className="size-4" />
                                                            Detalhes
                                                        </DropdownMenuItem>
                                                    ) : null}
                                                    {canConfirm ? (
                                                        <DropdownMenuItem
                                                            className="gap-2"
                                                            onClick={() => openModal('AUTORIZAR', undefined, undefined, [tx.id])}
                                                        >
                                                            <CheckCircle2 className="size-4" />
                                                            Confirmar pagamento
                                                        </DropdownMenuItem>
                                                    ) : null}
                                                    {!hasActions ? (
                                                        <DropdownMenuItem disabled>Sem acções disponíveis</DropdownMenuItem>
                                                    ) : null}
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                )
                            })}
                        </TableBody>
                    </Table>
                </motion.div>
            )}
        </SectionCard>
    )
}
