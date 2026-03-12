import { useTransactionsModal } from "./useModal"
import { AccountType } from "@prisma/client"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export const Nemes = [
    'BFA', 'BAI', 'Atlantico', 'Caixa Angola', 'Standerd Bank', 'BIC', 'BCH', 'BIR'
]

export default function NewAccountNameStep() {
    const { bankName, setBankName, setStep } = useTransactionsModal()

    return (
        <>
            <div className="grid grid-cols-1 gap-4 my-4">
                {Nemes.map((t) => (
                    <div
                        key={t}
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            setBankName(t as any)
                            setStep(6)
                        }}
                        className={`p-4 border overflow-auto text-sm text-center rounded-lg cursor-pointer transition hover:bg-card-foreground hover:text-secondary
                                    ${bankName === t ? "border-primary bg-primary/10" : "border-gray-200"}`}
                    >

                        {t.toUpperCase()}
                    </div>
                ))}


                {/* <Button>{`Confirmar`.toUpperCase()} <Check /> </Button> */}
            </div>
        </>
    )
}
