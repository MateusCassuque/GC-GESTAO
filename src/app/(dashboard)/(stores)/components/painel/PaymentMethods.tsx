import { formatCurrency } from "@/lib/utils";

export function PaymentMethods({ contas }: { contas: { name: string, total: number }[] }) {
    return (
        <div className="p-4 rounded-2xl border">
            <h3 className="font-semibold mb-4">Métodos de Pagamento</h3>

            <div className="space-y-3">
                {contas.map(c => (<div className="flex justify-between">
                    <span>{c.name}</span>
                    <strong>{formatCurrency(c.total)}</strong>
                </div>))}
            </div>
        </div>
    )
}