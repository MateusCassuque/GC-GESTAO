'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ChartBarDecreasing, GitPullRequestClosed, RotateCcw } from 'lucide-react'
import { useFinance } from '@/store'
import { cn, formatCurrency, formatDate, formatDateNotTime } from '@/lib/utils'
import { SectionCard } from '@/components/layout/SectionCard'
import { DownloadList } from '@/components/shared/download'
import { handleExport } from '@/hooks/export'
import { FinanceFilterSelect } from './FinanceFilterSelect'
import { FinanceTableSkeleton } from './FinanceTableSkeleton'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { IDespesas } from '@/types'

interface props {
    despesas: IDespesas[]
}

export const DespesasTab: React.FC<props> = ({ despesas }) => {
    const { loading } = useFinance()

    const [categoria, setCategoria] = useState('')
    const [date, setDate] = useState('')

    const categorias = useMemo(
        () => Array.from(new Set(despesas.map((e) => e.category).filter(Boolean))).sort(),
        [despesas]
    )

    const filteredTx = useMemo(() => {
        return despesas.filter((l) => {
            const sameDate = date ? formatDateNotTime(l.createdAt) === formatDateNotTime(date) : true
            const sameCategory = categoria ? l.category === categoria : true

            return sameCategory && sameDate
        })
    }, [categoria, date, despesas])

    const hasFilters = Boolean(categoria || date)

    const clearFilters = () => {
        setCategoria('')
        setDate('')
    }

    return (
        <SectionCard
            title="Despesas"
            description={`${filteredTx.length} de ${despesas.length} despesas`}
            icon={GitPullRequestClosed}
            actions={
                <DownloadList
                    onCSV={() => { handleExport('csv', 'expenses', filteredTx) }}
                    onEXCEL={() => { handleExport('excel', 'expenses', filteredTx) }}
                    onPDF={() => { handleExport('pdf', 'expenses', filteredTx) }}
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
                <FinanceTableSkeleton variant="expenses" />
            ) : filteredTx.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-1.5 px-5 py-12 text-center">
                    <span className="flex size-11 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                        <GitPullRequestClosed className="size-5" />
                    </span>
                    <p className="text-sm font-medium">
                        {hasFilters ? 'Nenhuma despesa corresponde aos filtros' : 'Sem despesas registadas'}
                    </p>
                    <p className="max-w-sm text-xs text-muted-foreground">
                        {hasFilters
                            ? 'Ajuste ou limpe os filtros para ver mais resultados.'
                            : 'As despesas registadas aparecem aqui com data, categoria e valor.'}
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
                                    Categoria
                                </TableHead>
                                <TableHead className="hidden text-[11px] font-semibold uppercase tracking-wider text-muted-foreground sm:table-cell">
                                    Descrição
                                </TableHead>
                                <TableHead className="pr-4 text-right text-[11px] font-semibold uppercase tracking-wider text-muted-foreground sm:pr-5">
                                    Valor
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredTx.map((tx) => (
                                <TableRow key={tx.id} className="transition-colors hover:bg-muted/30">
                                    {/* Data */}
                                    <TableCell className="whitespace-nowrap pl-4 text-sm text-muted-foreground sm:pl-5">
                                        {formatDate(tx.createdAt)}
                                    </TableCell>

                                    {/* Categoria */}
                                    <TableCell>
                                        <Badge variant="outline" className="font-medium">
                                            {tx.category}
                                        </Badge>
                                    </TableCell>

                                    {/* Descrição */}
                                    <TableCell className="hidden sm:table-cell">
                                        <span
                                            className="block max-w-[280px] truncate text-sm text-muted-foreground"
                                            title={tx.note ?? undefined}
                                        >
                                            {tx.note || '—'}
                                        </span>
                                    </TableCell>

                                    {/* Valor */}
                                    <TableCell className="whitespace-nowrap pr-4 text-right text-sm font-semibold tabular-nums text-rose-600 dark:text-rose-400 sm:pr-5">
                                        <span className={cn('tabular-nums')}>
                                            - {formatCurrency(Math.abs(Number(tx.amount) || 0))}
                                        </span>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </motion.div>
            )}
        </SectionCard>
    )
}
