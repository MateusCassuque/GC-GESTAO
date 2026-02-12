import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

export function StockTableSkeleton({ rows = 5 }) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Nome</TableHead>
                    <TableHead>Categoria</TableHead>
                    <TableHead>Preço</TableHead>
                    <TableHead>Stock atual</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Ações</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {Array.from({ length: rows }).map((_, i) => (
                    <TableRow key={i}>
                        <TableCell><div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-32 animate-pulse" /></TableCell>
                        <TableCell><div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24 animate-pulse" /></TableCell>
                        <TableCell><div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-20 animate-pulse" /></TableCell>
                        <TableCell><div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-16 animate-pulse" /></TableCell>
                        <TableCell><div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-16 animate-pulse" /></TableCell>
                        <TableCell><div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-20 animate-pulse" /></TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}