import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

export function StockTableSkeleton({ rows = 5 }: { rows?: number }) {
    return (
        <Table>
            <TableHeader>
                <TableRow className="hover:bg-transparent">
                    <TableHead>Produto</TableHead>
                    <TableHead className="hidden sm:table-cell">Categoria</TableHead>
                    <TableHead>Preço</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead className="hidden lg:table-cell">Valor em stock</TableHead>
                    <TableHead className="hidden sm:table-cell">Estado</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {Array.from({ length: rows }).map((_, i) => (
                    <TableRow key={i} className="hover:bg-transparent">
                        <TableCell>
                            <div className="flex items-center gap-3">
                                <div className="size-10 animate-pulse rounded-xl bg-muted" />
                                <div className="space-y-1.5">
                                    <div className="h-3.5 w-32 animate-pulse rounded bg-muted" />
                                    <div className="h-2.5 w-16 animate-pulse rounded bg-muted/70" />
                                </div>
                            </div>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                            <div className="h-5 w-20 animate-pulse rounded-full bg-muted" />
                        </TableCell>
                        <TableCell>
                            <div className="h-4 w-20 animate-pulse rounded bg-muted" />
                        </TableCell>
                        <TableCell>
                            <div className="h-6 w-12 animate-pulse rounded-full bg-muted" />
                        </TableCell>
                        <TableCell className="hidden lg:table-cell">
                            <div className="h-4 w-20 animate-pulse rounded bg-muted" />
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                            <div className="h-5 w-20 animate-pulse rounded-full bg-muted" />
                        </TableCell>
                        <TableCell>
                            <div className="ml-auto h-8 w-8 animate-pulse rounded-lg bg-muted" />
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}
