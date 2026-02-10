
'use client'

import { ConfirmJobModal } from "@/components/shared"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { usePropostaStore, useUserStore } from "@/store"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function PageConfirme() {
    const { propostaId: id } = useParams()
    const { getPropostaById, currentProposta: proposta, confirmeJob } = usePropostaStore()
    const { currentUser } = useUserStore()
    const [comissao, SetComissao] = useState(0)
    const [open, SetOpen] = useState(true)
    const [insufficient, SetInsufficient] = useState(0)
    const rota = useRouter()

    useEffect(() => {
        getPropostaById(id?.toString() || '')
    }, [id])

    useEffect(() => {
        if (proposta?.orcamento)
            SetComissao(proposta.orcamento * 0.10)

        if (currentUser?.balance) SetInsufficient(currentUser.balance - comissao)

    }, [proposta?.orcamento, currentUser?.balance])

    const onConfirmeJob = async () => {
        if (proposta) {
            const response = await confirmeJob(proposta)
            if (response) rota.replace(`/projeto/jobs/${response}`)
        }
    }

    return (
        <div className="flex items-center justify-center w-full h-screen blur-xs">
            <Card className="w-2xl " >
                <CardContent className="rounded-2xl">
                    <CardHeader>
                        <CardTitle>Confirmar trabalho</CardTitle>
                    </CardHeader>

                    <div className="space-y-4 text-sm">
                        <p>
                            Você foi escolhido para o projeto {' '}
                            <strong>{proposta?.projeto?.titulo}</strong>.
                        </p>

                        <div className="rounded-xl border p-4 space-y-2">
                            <div className="flex justify-between">
                                <span>Valor do projeto</span>
                                <span>{proposta?.orcamento.toLocaleString()} Kz</span>
                            </div>

                            <div className="flex justify-between font-medium">
                                <span>Consumo de créditos (10%)</span>
                                <span>{comissao.toLocaleString()} AO</span>
                            </div>

                            <div className="flex justify-between">
                                <span>Saldo atual</span>
                                <span>{currentUser?.balance.toLocaleString()} AO</span>
                            </div>

                            <div className="flex justify-between">
                                <span>Saldo após confirmação</span>
                                <span className={insufficient < 0 ? 'text-destructive' : ''}>
                                    {insufficient} AO
                                </span>
                            </div>
                        </div>

                        <ul className="text-xs text-muted-foreground space-y-1">
                            <li>✔️ Pagamento direto com o cliente</li>
                            <li>✔️ Sem mensalidades</li>
                            <li>✔️ Só paga porque ganhou</li>
                        </ul>

                        {insufficient < 0 && (
                            <p className="text-sm text-destructive">
                                Saldo insuficiente para confirmar este trabalho.
                            </p>
                        )}

                        {/* <div className="flex justify-end gap-2 pt-2">
                            <Button variant="ghost"
                            //   onClick={onClose}
                            >

                                Cancelar
                            </Button>

                            <Button
                                disabled={insufficient < 0}
                            // onClick={onConfirm}
                            >
                                Confirmar e avançar
                            </Button>
                        </div> */}
                    </div>
                </CardContent>
            </Card>

            <ConfirmJobModal
                balance={currentUser?.balance || 0}
                budget={proposta?.orcamento || 0}
                onClose={() => {
                    SetOpen(!open)
                    rota.back()
                }}
                onConfirm={onConfirmeJob}
                projectTitle={proposta?.projeto?.titulo || ''}
                key={proposta?.id}
                open
            />
        </div>
    )
}