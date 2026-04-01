import { useTransactionsModal } from "./useModal"
import { AccountType } from "@prisma/client"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export const types = [
    'BANK',
    // 'MOBILE_MONEY',
    // 'CASH',
    // 'PAYMENT_GATEWAY',
]

export default function NewAccountTypeStep() {
    const { bankType, setBankType, setStep } = useTransactionsModal()

    return (
        <>
            <div className="grid grid-cols-1 gap-4 my-4">
                {types.map((t) => (
                    <div
                        key={t}
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            setBankType(t as AccountType)
                            setStep(5)
                        }}
                        className={`p-4 border overflow-auto text-sm text-center rounded-lg cursor-pointer transition hover:bg-card-foreground hover:text-secondary
                                    ${bankType === t ? "border-primary bg-primary/10" : "border-gray-200"}`}
                    >

                        {t.toUpperCase()}
                    </div>
                ))}


                {/* <Button>{`Confirmar`.toUpperCase()} <Check /> </Button> */}
            </div>
        </>
    )
}
