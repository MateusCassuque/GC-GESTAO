import { OrderHistory } from "@prisma/client"
import { formatDistanceToNow } from "date-fns"
import { pt } from "date-fns/locale"
import { CheckCircle2, Clock, History, Plus, XCircle } from "lucide-react"
import { SectionCard } from "@/components/layout/SectionCard"
import { cn } from "@/lib/utils"

interface IeventTimeProps {
    atividades: OrderHistory[]
}

const historyMeta = {
    finish: {
        icon: CheckCircle2,
        tone: "text-emerald-600 dark:text-emerald-400",
        ring: "bg-emerald-500/10 ring-emerald-500/15",
    },
    update: {
        icon: Clock,
        tone: "text-amber-600 dark:text-amber-400",
        ring: "bg-amber-500/10 ring-amber-500/15",
    },
    new: {
        icon: Plus,
        tone: "text-primary",
        ring: "bg-primary/10 ring-primary/15",
    },
    default: {
        icon: XCircle,
        tone: "text-rose-600 dark:text-rose-400",
        ring: "bg-rose-500/10 ring-rose-500/15",
    },
} as const

export const EventeTimeLine: React.FC<IeventTimeProps> = ({ atividades }) => {
    return (
        <SectionCard
            title="Histórico"
            description="Movimentos registados neste pedido"
            icon={History}
            flush
        >
            {atividades.length === 0 ? (
                <p className="px-5 py-8 text-center text-sm text-muted-foreground">
                    Ainda sem histórico registado.
                </p>
            ) : (
                <ol className="px-5 py-4">
                    {atividades.map((row, index) => {
                        const conf =
                            historyMeta[row.tipo as keyof typeof historyMeta] ??
                            historyMeta.default
                        const Icon = conf.icon
                        const isLast = index === atividades.length - 1

                        return (
                            <li
                                key={row.id}
                                className="relative flex gap-3 pb-4 last:pb-0"
                            >
                                {!isLast ? (
                                    <span
                                        aria-hidden
                                        className="absolute left-[15px] top-9 h-[calc(100%-2rem)] w-px bg-border"
                                    />
                                ) : null}

                                <span
                                    className={cn(
                                        "relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full ring-1",
                                        conf.ring
                                    )}
                                >
                                    <Icon className={cn("size-4", conf.tone)} />
                                </span>

                                <div className="min-w-0 pt-0.5">
                                    <p className="text-sm leading-relaxed">
                                        {row.descricao}
                                    </p>
                                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                                        {formatDistanceToNow(
                                            new Date(row.createdAt),
                                            {
                                                locale: pt,
                                                addSuffix: true,
                                                includeSeconds: true,
                                            }
                                        )}
                                    </p>
                                </div>
                            </li>
                        )
                    })}
                </ol>
            )}
        </SectionCard>
    )
}
