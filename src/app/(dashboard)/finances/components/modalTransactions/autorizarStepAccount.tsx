'use client'

import { useFinance, useOrderStore, useStore } from "@/store"
import { useTransactionsModal } from "./useModal"
import { useEffect, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { usePathname } from "next/navigation"


export default function AutorizarStepAccount() {
    const { contaId, id, type, typeOp, step, contaIdPara, newTransactionData, setContaIdPara, closeModal, setStep, setContaId } = useTransactionsModal()
    const { contas, isSaving, fetchContas, aproveTransaction, transferTo, createTransaction } = useFinance()
    const { currentStore } = useStore()
    const { completarEntrega } = useOrderStore()
    const { createExpense, isSaving: isSavingExpense } = useFinance()
    const pathName = usePathname()
    const { fetchOrderById } = useOrderStore()

    const saving = useMemo(() => {
        if (isSaving) return isSaving
        if (isSavingExpense) return isSavingExpense
    }, [isSaving, isSavingExpense])

    useEffect(() => {
        if (currentStore?.id) {
            if (!contas.length)
                fetchContas(currentStore.id)
        }
    }, [currentStore, step])

    const contasSelect = useMemo(() => {
        if (type === 'TRANSFER' && step === 11) return contas.filter(c => c.id != contaId)

        return contas
    }, [step])

    const handleAProve = async () => {
        if (currentStore?.id) {
            if (type === 'COMPLETE_ORDER') {
                if (!id) return toast.warning('ID não fornecido, actualiza a página')

                const res = await completarEntrega(id, contaId)
                if (res) {
                    closeModal()
                    if (pathName.startsWith('/orders/'))
                        fetchOrderById(id)
                }

            } else if (type === 'AUTORIZAR') {
                if (!id) return toast.warning('ID não fornecido, actualiza a página')

                const res = await aproveTransaction(currentStore.id, id, contaId)
                if (res) closeModal()
            } else if (type === 'TRANSFER') {
                if (step === 9) return setStep(step + 1)

                const res = await transferTo(newTransactionData?.amount || 0, newTransactionData?.description || '', contaId, contaIdPara)

                if (res) closeModal()

            } else if (type === 'CREATE') {
                if (typeOp === 'SAIDA') {
                    const res = await createExpense(
                        currentStore.id,
                        newTransactionData?.amount || 0,
                        newTransactionData?.expenseCategory || '',
                        newTransactionData?.description || '',
                        contaId
                    )
                    if (res) return closeModal()
                } else if (typeOp === 'ENTRADA') {
                    const res = await createTransaction(
                        currentStore.id,
                        newTransactionData?.amount || 0,
                        newTransactionData?.description || '',
                        contaId
                    )
                    if (res) return closeModal()
                }
            }
        } else {
            toast.warning('ID não fornecido, actualiza a página')
        }
    }

    return (
        <>
            <div className="grid grid-cols-1 gap-4 my-4">
                {type === 'TRANSFER' && step === 11 && contaId === undefined ? null : <div
                    key={'caixa'}
                    onClick={(e) => {
                        e.stopPropagation()
                        e.preventDefault()
                        if (type === 'TRANSFER') {
                            step === 9 ? setContaId(undefined) : setContaIdPara(undefined)
                        } else {
                            setContaId(undefined)
                        }
                    }}
                    className={`p-4 border overflow-auto text-sm text-center rounded-lg cursor-pointer transition hover:bg-card-foreground hover:text-secondary
                                    ${((type === 'TRANSFER' && step === 11 && contaIdPara === undefined) || contaId == undefined) ? "border-primary bg-primary/10" : "border-gray-200"}`}
                >

                    CAIXA - CASH / LOJA
                </div>}

                {contasSelect.map((t) => (
                    <div
                        key={t.id}
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()

                            if (type === 'TRANSFER') {
                                step === 9 ? setContaId(t.id) : setContaIdPara(t.id)
                            } else {
                                setContaId(t.id)
                            }
                        }}
                        className={`p-4 border overflow-auto text-sm text-center rounded-lg cursor-pointer transition hover:bg-card-foreground hover:text-secondary
                                    ${contaId === t.id || contaIdPara === t.id ? "border-primary bg-primary/10" : "border-gray-200"}`} >

                        {t.bankName?.toUpperCase()} - {t.name.toUpperCase()}
                    </div>
                ))}


                <div className={`flex flex-wrap items-center ${step != 9 ? 'justify-between' : 'justify-end'}`}>
                    {type != 'COMPLETE_ORDER' && step != 9 ? <Button
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            step === 11 ? setStep(10) : step === 8 ? setStep(3) : setStep(7)
                        }}
                        disabled={saving}
                        variant={'outline'} size={'sm'}>
                        <ArrowLeft />
                        {`voltar`.toUpperCase()}
                    </Button> : undefined}

                    <Button
                        className={`${type === 'COMPLETE_ORDER' ? 'w-full' : ''}`}
                        onClick={(e) => {
                            // if (!contaId) return toast.warning('Seleciona uma operação!')
                            e.stopPropagation()
                            e.preventDefault()
                            handleAProve()
                        }}
                        size={'sm'}
                        disabled={saving}>
                        {`${step === 9 ? 'Proxímo' : 'Confirmar'}`.toUpperCase()}
                        {saving ? <Loader2 className="animate-spin" /> : step === 9 ? <ArrowRight /> : <Check />}
                    </Button>
                </div>
            </div>
        </>
    )
}
