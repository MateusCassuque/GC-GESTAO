import { useTransactionsModal } from "./useModal"
import { TransactionType } from "@prisma/client"

export const types = [
    { label: "Entrada", value: "ENTRADA" },
    { label: "Saida", value: "SAIDA" },
    // { label: "Transferência de Contas", value: "TR" },
]
export default function StepType() {
    const { type, setTransactionData, setStep, setTypeOp } = useTransactionsModal()

    return (
        <>
            <div className="grid grid-cols-1 gap-4 my-4">
                {types.map((t) => (
                    <div
                        key={t.value}
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            t.value === 'TR' ? setTransactionData({ type: 'SAIDA' as TransactionType }) : setTransactionData({ type: t.value as TransactionType })
                            setTypeOp(t.value as "ENTRADA" | "SAIDA" | "TR")

                            if (t.value === 'ENTRADA') return setStep(3)

                            return setStep(2)
                        }}

                        className={`p-4 border text-center rounded-lg cursor-pointer transition hover:bg-card-foreground/90 hover:text-secondary
                            ${type === t.value ? "border-primary bg-primary/10" : "border-gray-200"}`}
                    >
                        {t.label.toUpperCase()}
                    </div>
                ))}

            </div>
        </>
    )
}
