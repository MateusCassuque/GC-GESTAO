'use client'

import { Button } from '@/components/ui/button'
import { copyObjectPretty, formatCurrency, simpleCopyPretty } from '@/lib/utils'
import { useStore, useUserStore } from '@/store'
import { motion } from 'framer-motion'
import { Check, Copy } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'


export default function Panding() {
    const { currentStore } = useStore()
    const pagamento = currentStore?.payments?.find(py => py.status === 'PENDING')
    const subscriptionWithPlano = currentStore?.subscriptions
    const [copy, setCopy] = useState(false)

    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border shadow bg-card px-4 w-fit mx-1"
        >
            <div className="mt-2 sm:text-2xl font-semibold">
                <h1 className='p-4'>Pagamento Em Andamento</h1>
                <p><span className="not-sm:text-xs text-sm text-muted-foreground">A conta será libera após Finalizar o pagamento</span></p>
            </div>
            <div className="flex flex-wrap gap-2 items-center justify-center">

                <div className="relative sm:w-30 w-25 sm:h-30 h-25 m-4">
                    <Image
                        fill
                        alt='Logotipo do multicaixa'
                        src={`/images/multicaixa.webp`}
                        className='rounded-3xl'
                    />
                </div>

                <div className="mt-2 text-2xl font-semibold flex flex-col gap-4">
                    <p><span className="text-xs text-muted-foreground">Pagamento por Referência</span></p>
                    <div className="flex items-center justify-between gap-4">
                        <p>
                            <span className="text-sm text-muted-foreground">Entidade:</span> &nbsp;
                            <span className="text-sm">{10116}</span>
                        </p>

                        <Button variant={'secondary'}
                            onPointerLeave={(e) => {
                                setCopy(false)
                            }}
                            className='cursor-pointer'
                            size={'sm'}

                            onClick={async (e) => {
                                e.stopPropagation()
                                e.preventDefault()
                                setCopy(true)
                                await simpleCopyPretty('10116')
                            }}> {copy ? <Check /> : <Copy />} </Button>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                        <p>
                            <span className="text-sm text-muted-foreground">Referência:</span> &nbsp;
                            <span className="text-sm">{935044500}</span>
                        </p>

                        <Button variant={'secondary'}
                            onPointerLeave={(e) => {
                                setCopy(false)
                            }}
                            className='cursor-pointer'
                            size={'sm'}

                            onClick={async (e) => {
                                e.stopPropagation()
                                e.preventDefault()
                                setCopy(true)
                                await simpleCopyPretty('10116')
                            }}> {copy ? <Check /> : <Copy />} </Button>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                        <p>
                            <span className="text-sm text-muted-foreground">Valor:</span> &nbsp;
                            <span className="text-sm">{formatCurrency(subscriptionWithPlano?.plan?.price || 0)}</span>
                        </p>
                    </div>
                    <p><span className="text-xs text-muted-foreground">Plano {subscriptionWithPlano?.plan?.name}</span></p>

                    <p className='text-center p-2'>
                        <span className="text-sm text-primary p-4 animate-pulse">{pagamento?.status === 'PENDING' ?
                            'Pendente'.toUpperCase()
                            : pagamento?.status === 'CONFIRMED' ? 'Aprovado'.toUpperCase() : 'Recusado'.toUpperCase()}</span>
                    </p>
                </div>
            </div>
        </motion.div>
    )
}