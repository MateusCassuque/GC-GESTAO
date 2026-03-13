import { useTransactionsModal } from "./useModal"
import { AccountType } from "@prisma/client"
import { Button } from "@/components/ui/button"
import { Check, UserCircle2, WalletCards } from "lucide-react"
import { ModalFooter } from "@/app/(dashboard)/orders/components/OrderModal/components/ModalFooter"
import { useForm } from "react-hook-form"
import z from "zod"
import { Form, FormField, FormItem } from "@/components/ui/form"
import { zodResolver } from "@hookform/resolvers/zod"
import { InputWithIcon } from "@/components/lib"
import { useFinance, useStore } from "@/store"
import { toast } from "sonner"


const schema = z.object({
    name: z.string().min(1, 'Nome é obrigatório'),
    accountNo: z.string().min(1, 'Nome é obrigatório')
})

type schemaType = z.infer<typeof schema>

export default function NewAccountNumberStep() {
    const { bankName, bankType, setStep, closeModal } = useTransactionsModal()
    const { currentStore } = useStore()
    const { createAccount, isSaving } = useFinance()

    const form = useForm<schemaType>({
        resolver: zodResolver(schema)
    })

    const handleSubmit = form.handleSubmit(async (data: schemaType) => {
        if (currentStore?.id) {
            const res = await createAccount(
                currentStore.id, data.name, bankName as string, bankType as AccountType, data.accountNo
            )

            if (res) closeModal()
        } else {
            toast.warning('ID não fornecido, actualiza a página')
        }
    })

    return (

        <Form {...form}> <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-4 mb-4">
                <FormField
                    name='name'
                    control={form.control}
                    render={({ field }) => (
                        <FormItem>
                            <InputWithIcon
                                icon={UserCircle2}
                                {...field}
                                not_edit
                                className=""
                                placeholder="Nome do Titular da Conta"
                            />
                        </FormItem>
                    )}
                />

                <FormField
                    name='accountNo'
                    control={form.control}
                    render={({ field }) => (
                        <FormItem>
                            <InputWithIcon
                                icon={WalletCards}
                                {...field}
                                not_edit
                                className=""
                                placeholder="Número da Conta"
                            />
                        </FormItem>
                    )}
                />
            </div>

            <ModalFooter
                loading={isSaving}
                onCancel={() => { }}
                onNext={handleSubmit}
                onPrev={() => { setStep(5) }}
                key={'banck'}
                textButton="Salvar"
                stepSended={6}
            />
        </form> </Form>

    )
}
