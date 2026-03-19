import { useTransactionsModal } from "./useModal"
import { ExpenseCategory, TransactionType } from "@prisma/client"

export const types = [
    { label: "LUZ", value: "LUZ" },
    { label: "AGUA", value: "AGUA" },
    { label: "OUTROS", value: "OUTROS" },
    { label: "ALUGUEL", value: "ALUGUEL" },
    { label: "SALARIO", value: "SALARIO" },
    { label: "INTERNET", value: "INTERNET" },
    { label: "MARKTIGN", value: "MARKTIGN" },
    { label: "TRANSPORTE", value: "TRANSPORTE" },
]

export default function StepCategory() {
    const { setTransactionData, setStep, setTypeOp, newTransactionData } = useTransactionsModal()

    return (
        <>
            <div className="grid grid-cols-1 gap-4 my-4">
                {types.map((t) => (
                    <div
                        key={t.value}
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            setTransactionData({ expenseCategory: t.value as ExpenseCategory })
                            setStep(3)
                        }}
                        className={`p-4 border text-center rounded-lg cursor-pointer transition hover:bg-card-foreground hover:text-secondary
          ${newTransactionData?.expenseCategory === t.value ? "border-primary bg-primary/10" : "border-gray-200"}`}
                    >
                        {t.label.toUpperCase()}
                    </div>
                ))}

            </div>
        </>
    )
}
