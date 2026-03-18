'use client'

import { useStockMovement } from "@/store/stock/useStockModal"
import { ModalFooter } from "../../orders/components/OrderModal/components/ModalFooter"
import { formatCurrency } from "@/lib/utils"
import { useForm } from "react-hook-form"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Form, FormField, FormItem } from "@/components/ui/form"
import { useEffect } from "react"
import StepProductHelp from "./StepProductHelp"


export default function StepMovementLot() {
    const { setNewProductData, newProductData, setStep, setLarge, product } = useStockMovement()

    const form = useForm({
        defaultValues: {
            notLot: newProductData?.notLot
        }
    })

    const notLot = form.watch('notLot')

    useEffect(() => {
        setNewProductData({
            cost: undefined,
            price: undefined,
            stock: undefined,
            lotId: undefined,
            notLot,
        })

        setLarge(notLot || false)
    }, [notLot])

    return (
        <>
            {notLot ? <StepProductHelp />
                : <div className="grid grid-cols-1 gap-4 my-4">
                    {product?.lots?.map((t) => (
                        <div
                            key={t.id}
                            onClick={() => setNewProductData({ lotId: t.id })}
                            className={`p-4 border rounded-lg cursor-pointer transition text-sm 
                            ${newProductData?.lotId === t.id ? "border-primary bg-primary/10" : "border-gray-200"}`}
                        >
                            #{t.id.substring(0, 8)} - <span className="font-medium">Custo:</span> {formatCurrency(t.unitCost)} - <span className="font-medium">Quantidade:</span> {t.quantity}
                        </div>
                    ))}

                </div>
            }

            <Form {...form}> <form>
                <FormField
                    name="notLot"
                    control={form.control}
                    render={({ field }) => (
                        <FormItem>
                            <div className="flex items-center gap-2 m-2">
                                <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                                <Label className="text-sm text-muted-foreground font-normal"> Nova Variante </Label>
                            </div>
                        </FormItem>
                    )}
                />
            </form> </Form>

            {newProductData?.notLot ? null : <ModalFooter
                loading={false}
                onCancel={() => { }}
                onNext={() => { setStep(3) }}
                onPrev={() => { setStep(1) }}
                textButton="Proximo"
                notSave
                stepSended={2}
            />}
        </>
    )
}
