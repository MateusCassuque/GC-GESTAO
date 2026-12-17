import { Plus } from 'lucide-react'
import { SectionHeading } from './section-heading'

const faqs = [
    {
        q: 'Preciso de conhecimentos técnicos para usar a KShop?',
        a: 'Não. A criação da loja é guiada passo a passo e o painel foi desenhado para ser usado por qualquer pessoa. Em poucos minutos consegue adicionar produtos e partilhar o seu link.',
    },
    {
        q: 'Quanto custa começar?',
        a: 'Pode criar a sua loja gratuitamente no plano Starter. À medida que o negócio cresce, pode mudar para um plano com mais produtos, utilizadores e funcionalidades.',
    },
    {
        q: 'Que métodos de pagamento posso aceitar?',
        a: 'Transferência bancária, pagamento na entrega e outros métodos configuráveis. Cada loja define as opções que fazem sentido para os seus clientes.',
    },
    {
        q: 'Consigo gerir entregas e entregadores?',
        a: 'Sim. Pode atribuir entregadores, acompanhar o estado de cada entrega e controlar o stock que está em loja e o que está com a equipa de entrega.',
    },
    {
        q: 'A minha loja funciona no telemóvel?',
        a: 'Totalmente. Tanto a loja online como o painel de gestão são responsivos e funcionam bem em telemóvel, tablet e computador.',
    },
    {
        q: 'Posso ter mais do que uma loja?',
        a: 'Sim. Nos planos Pro pode gerir múltiplas lojas e definir permissões diferentes para cada membro da equipa.',
    },
]

export function KShopFaq() {
    return (
        <section className="relative border-y border-border bg-muted/40 py-20 sm:py-28">
            <div className="mx-auto max-w-3xl px-5 sm:px-6">
                <SectionHeading
                    eyebrow="Dúvidas"
                    title="Perguntas frequentes"
                    description="Se não encontrar o que procura, fale com a nossa equipa — respondemos em português."
                />

                <div className="mt-10 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card/70">
                    {faqs.map((f) => (
                        <details key={f.q} className="group">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-medium text-foreground/90 transition-colors hover:text-foreground [&::-webkit-details-marker]:hidden">
                                {f.q}
                                <Plus className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-45" />
                            </summary>
                            <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    )
}
