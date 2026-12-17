'use client'

import { Skeleton } from '@/components/ui/skeleton'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

interface FinanceTableSkeletonProps {
    rows?: number
    variant?: 'transactions' | 'expenses'
}

/** Linhas de carregamento com as colunas reais das tabelas financeiras. */
export function FinanceTableSkeleton({ rows = 5, variant = 'transactions' }: FinanceTableSkeletonProps) {
    if (variant === 'expenses') {
        return (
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
                    {Array.from({ length: rows }).map((_, i) => (
                        <TableRow key={i} className="hover:bg-transparent">
                            <TableCell className="pl-4 sm:pl-5">
                                <Skeleton className="h-4 w-28" />
                            </TableCell>
                            <TableCell>
                                <Skeleton className="h-5 w-20 rounded-full" />
                            </TableCell>
                            <TableCell className="hidden sm:table-cell">
                                <Skeleton className="h-4 w-40" />
                            </TableCell>
                            <TableCell className="pr-4 sm:pr-5">
                                <Skeleton className="ml-auto h-4 w-24" />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        )
    }

    return (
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
                    <TableHead className="w-12 pr-4 sm:pr-5" />
                </TableRow>
            </TableHeader>
            <TableBody>
                {Array.from({ length: rows }).map((_, i) => (
                    <TableRow key={i} className="hover:bg-transparent">
                        <TableCell className="pl-4 sm:pl-5">
                            <Skeleton className="h-4 w-28" />
                        </TableCell>
                        <TableCell>
                            <Skeleton className="h-5 w-16 rounded-full" />
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                            <Skeleton className="h-5 w-20 rounded-full" />
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                            <Skeleton className="h-4 w-40" />
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                            <Skeleton className="h-5 w-20 rounded-full" />
                        </TableCell>
                        <TableCell>
                            <Skeleton className="ml-auto h-4 w-24" />
                        </TableCell>
                        <TableCell className="pr-4 sm:pr-5">
                            <Skeleton className="ml-auto size-8 rounded-lg" />
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}
