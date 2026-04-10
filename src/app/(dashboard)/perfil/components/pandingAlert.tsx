'use client'

import { formatCurrency, simpleCopyPretty } from '@/lib/utils'
import { Check, Copy, Loader, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { useStore, useUserStore } from '@/store'
import { useMemo, useState } from 'react'
import Image from 'next/image'
import { Badge } from '@/components/ui/badge'
import { usePayments } from '@/store/plan'


export default function Panding() {
    const [copy, setCopy] = useState(false)
    const { currentPayment, isSaving, paymentAprove, paymentOrder, paymentReject } = usePayments()
    const { currentUser } = useUserStore()

    const admin = useMemo(() => {
        return currentUser?.role === 'ADMIN'
    }, [currentUser])


    if (!currentPayment) return <div>
        <p>Subscrição não encontrada!</p>
    </div>


    const adminHid = useMemo(() => {
        return ((admin && currentPayment.status != 'CONFIRMED') || (!admin && !currentPayment.storeConfirme))
    }, [admin])


    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border shadow bg-card px-4 w-fit mx-2"
        >
            <div className="mt-2 sm:text-2xl font-semibold">
                <h1 className='p-4'>{currentPayment.status === 'CONFIRMED' ? 'Detalhes do último Pagamento' : 'Pagamento Em Andamento'}</h1>
                {currentPayment.status != 'CONFIRMED' ? <p><span className="not-sm:text-xs text-sm text-muted-foreground">A conta será libera após Finalizar o pagamento</span></p> : null}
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
                            <span className="text-sm">{formatCurrency(currentPayment.amount)}</span>
                        </p>
                    </div>

                    <Badge variant={'outline'}><p>
                        <span className="text-xs text-muted-foreground">Plano {currentPayment.store?.subscriptions?.plan?.name}</span>
                    </p></Badge>

                    <div className="flex flex-wrap p-4 not-sm:justify-center items-center justify-between">
                        <p className='text-center p-2'>
                            <span className={`text-sm text-primary p-4 ${currentPayment.status === 'CONFIRMED' ? '' : 'animate-pulse'}`}>{currentPayment.status === 'PENDING' ?
                                'Pendente'.toUpperCase()
                                : currentPayment.status === 'CONFIRMED' ? 'Aprovado'.toUpperCase() : 'Recusado'.toUpperCase()}</span>
                        </p>

                        {adminHid ? <div className='flex items-center justify-between gap-2 flex-wrap'>
                            {(admin && currentPayment.status != 'FAILED') ? <Button variant={'destructive'}
                                className='cursor-pointer'
                                size={'sm'}

                                onClick={async (e) => {
                                    e.stopPropagation()
                                    e.preventDefault()
                                    if (admin) {
                                        paymentReject(currentPayment.id)
                                    }
                                }}>
                                Recusar {!isSaving ? <X /> : <Loader className='animate-spin' />}
                            </Button> : null}

                            <Button variant={'default'}
                                className='cursor-pointer'
                                size={admin ? 'sm' : 'lg'}

                                onClick={async (e) => {
                                    e.stopPropagation()
                                    e.preventDefault()
                                    if (!admin) {
                                        paymentOrder(currentPayment.id)
                                    } else { paymentAprove(currentPayment.id) }
                                }}>
                                {!admin ? 'Enviar Confirmação' : 'Confirmar'} {!isSaving ? <Check /> : <Loader className='animate-spin' />}
                            </Button>
                        </div> : null}
                    </div>
                </div>
            </div>
        </motion.div>
    )
}