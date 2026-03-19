import z from "zod"
import { useTransactionsModal } from "./useModal"
import { ExpenseCategory, TransactionType } from "@prisma/client"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Form, FormField, FormItem, FormMessage } from "@/components/ui/form"
import { InputWithIcon, TextAreaWithIcon } from "@/components/lib"
import { DollarSign, Text } from "lucide-react"
import { ModalFooter } from "@/app/(dashboard)/orders/components/OrderModal/components/ModalFooter"
import { useFinance, useStore } from "@/store"
import { toast } from "sonner"


const schema = z.object({
    amount: z.string().min(1, 'Valor é obrigatória'),
    note: z.string().min(1, 'Descreva a operação')
})

type schemaType = z.infer<typeof schema>

export default function StepFinaly() {
    const { setStep, newTransactionData, setTransactionData, typeOp, type, closeModal } = useTransactionsModal()
    const { createExpense, isSaving } = useFinance()
    const { currentStore } = useStore()

    const form = useForm<schemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            amount: newTransactionData?.amount?.toFixed(),
            note: newTransactionData?.description || ''
        }
    })

    const handleSubmit = form.handleSubmit(async (data: schemaType) => {
        if (currentStore?.id) {
            if (type === 'CREATE') {

                if (typeOp === 'SAIDA') {
                    const res = await createExpense(
                        currentStore.id, parseFloat(data.amount),
                        newTransactionData?.expenseCategory || '',
                        data.note
                    )

                    if (res) return closeModal()
                }

            } else if (type === 'TRANSFER') {
                setTransactionData({
                    amount: parseInt(data.amount),
                    description: data.note
                })
                setStep(11)
            }
        } else return toast.warning('Id da loja não fornecido, actualiza a página')
    })

    return (
        <div className="">
            <Form {...form}> <form onSubmit={handleSubmit} className="flex flex-col gap-4" >

                <FormField
                    name="amount"
                    control={form.control}
                    render={({ field }) => (
                        <FormItem>
                            <InputWithIcon
                                type="number"
                                not_edit
                                className=""
                                {...field}
                                icon={DollarSign}
                                placeholder="Valor"
                            />
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    name="note"
                    control={form.control}
                    render={({ field }) => (
                        <FormItem>
                            <TextAreaWithIcon
                                not_edit
                                className=""
                                placeholder="Descrição da Operação"
                                {...field}
                                icon={Text}
                            />
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <ModalFooter
                    loading={isSaving}
                    onCancel={() => { }}
                    onPrev={() => { type === 'TRANSFER' ? setStep(9) : setStep(2) }}
                    onNext={() => { handleSubmit() }}
                    stepSended={3}
                    textButton={type === 'TRANSFER' ? 'Proxímo' : 'Registrar'}
                    notSave
                />
            </form> </Form>
        </div>
    )
}
