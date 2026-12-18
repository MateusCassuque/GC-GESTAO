import { AlertTriangle, CheckCircle2, PackageX } from "lucide-react"
import { cn } from "@/lib/utils"

export default function StockInfo({ stock }: { stock: number }) {
    if (stock <= 0) {
        return (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 px-2.5 py-1 text-xs font-semibold text-red-600 ring-1 ring-red-500/20 dark:text-red-400">
                <PackageX className="size-3.5" />
                Produto esgotado
            </span>
        )
    }

    if (stock <= 5) {
        return (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-500/20 dark:text-amber-400">
                <AlertTriangle className="size-3.5" />
                Restam apenas {stock} unidades
            </span>
        )
    }

    return (
        <span
            className={cn(
                "inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-500/20 dark:text-emerald-400"
            )}
        >
            <CheckCircle2 className="size-3.5" />
            Em stock
        </span>
    )
}
