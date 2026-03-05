import { useStockMovement } from "@/store/stock/useStockModal"
import { ModalFooter } from "../../orders/components/OrderModal/components/ModalFooter"

export const types = [
    { label: "Entrada de estoque", value: "ENTRY" },
    { label: "Ajuste positivo", value: "ADJUSTMENT_IN" },
    { label: "Ajuste negativo", value: "ADJUSTMENT_OUT" },
]
export default function StepMovementType() {
    const { type, setType, setStep } = useStockMovement()

    return (
        <>
            <div className="grid grid-cols-1 gap-4 my-4">
                {types.map((t) => (
                    <div
                        key={t.value}
                        onClick={() => setType(t.value as any)}
                        className={`p-4 border rounded-lg cursor-pointer transition
          ${type === t.value ? "border-primary bg-primary/10" : "border-gray-200"}`}
                    >
                        {t.label}
                    </div>
                ))}

            </div>

            <ModalFooter
                loading={false}
                onCancel={() => { }}
                onNext={() => { setStep(3) }}
                onPrev={() => { setStep(1) }}
                textButton="Proximo"
                notSave
                stepSended={2}
            />
        </>
    )
}
