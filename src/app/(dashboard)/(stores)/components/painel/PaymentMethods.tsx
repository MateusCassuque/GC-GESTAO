import { formatCurrency } from "@/lib/utils"
import { SectionCard } from "@/components/layout/SectionCard"

export function PaymentMethods({ contas }: { contas: { name: string, total: number }[] }) {
    return (
        <SectionCard title="Métodos de Pagamento" description="Volume recebido por método">
            <div className="space-y-3">
                {contas.map((c, i) => (
                    <div
                        key={`${c.name}-${i}`}
                        className="flex items-center justify-between gap-3 rounded-xl border bg-background/50 px-3.5 py-3"
                    >
                        <span className="flex min-w-0 items-center gap-2.5 text-sm">
                            <span className="size-2 shrink-0 rounded-full bg-primary" />
                            <span className="truncate">{c.name || '—'}</span>
                        </span>
                        <strong className="shrink-0 text-sm tabular-nums">
                            {formatCurrency(c.total)}
                        </strong>
                    </div>
                ))}

                {!contas.length ? (
                    <p className="py-4 text-center text-sm text-muted-foreground">Sem contas registadas.</p>
                ) : null}
            </div>
        </SectionCard>
    )
}
