import { useStockMovement } from "@/store/stock/useStockModal"
import { ModalFooter } from "../../orders/components/OrderModal/components/ModalFooter"
import { useEffect } from "react"



export const typesMove1 = [
    { label: "Entrada de estoque", value: "ENTRY" },
]

export const typesMove2 = [
    { label: "Ajuste positivo", value: "ADJUSTMENT_IN" },
    { label: "Ajuste negativo", value: "ADJUSTMENT_OUT" },
]

export const typesMove = typesMove1.concat(typesMove2)


export default function StepMovementType() {
    const { type, typeModal, step, setLarge, setType, setStep } = useStockMovement()
    const types = typeModal === 'AJUST' ? typesMove2 : typesMove1

    useEffect(() => {
        setLarge(false)
    }, [step])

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
                onNext={() => { typeModal === 'AJUST' ? setStep(2) : setStep(3) }}
                onPrev={() => { setStep(1) }}
                textButton="Proximo"
                notSave
                stepSended={2}
            />
        </>
    )
}
