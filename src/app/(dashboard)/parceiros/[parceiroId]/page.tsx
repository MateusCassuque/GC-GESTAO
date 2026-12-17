'use client'

import { useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, UserRoundX } from 'lucide-react'
import { LogoLoading } from '@/components/layout'
import { Button } from '@/components/ui/button'
import { useUsers, useUserStore } from '@/store'
import { UserActions } from '../userActions'
import { OrderModal } from '../../orders/components/OrderModal/OrderModal'
import { DeliveryStockModal } from '../../deliveryStock/components/deliveryStockModal'
import { PartnerHeader } from './components/partner-header'
import { PartnerDeliveryView } from './components/partner-delivery-view'
import { PartnerCustomerView } from './components/partner-customer-view'
import { PartnerSalesView } from './components/partner-sales-view'
import { PartnerAccessView } from './components/partner-access-view'

export default function PartnerDetailPage() {
    const { currentParceiro, loading, fetchUserById } = useUsers()
    const { currentUser } = useUserStore()
    const { parceiroId } = useParams()
    const { push } = useRouter()

    const targetId =
        (typeof parceiroId === 'string' && parceiroId) ||
        (Array.isArray(parceiroId) ? parceiroId[0] : undefined) ||
        currentUser?.id

    useEffect(() => {
        if (targetId) fetchUserById(targetId)
    }, [targetId, fetchUserById])

    if (loading) return <LogoLoading />

    if (!currentParceiro) {
        return (
            <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="surface w-full rounded-2xl p-8"
                >
                    <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                        <UserRoundX className="size-6" />
                    </span>
                    <h1 className="mt-4 text-lg font-semibold tracking-tight">
                        Membro não encontrado
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Este membro pode ter sido removido ou o endereço está
                        incorrecto.
                    </p>
                    <Button
                        type="button"
                        variant="outline"
                        className="mt-5"
                        onClick={() => push('/parceiros')}
                    >
                        <ArrowLeft className="size-4" />
                        Voltar à equipa
                    </Button>
                </motion.div>
            </div>
        )
    }

    const user = currentParceiro

    const roleContent =
        user.role === 'DELIVERY' ? (
            <PartnerDeliveryView user={user} />
        ) : user.role === 'CUSTOMER' ? (
            <PartnerCustomerView user={user} />
        ) : user.role === 'STORE_SALES' ? (
            <PartnerSalesView user={user} />
        ) : (
            <PartnerAccessView user={user} />
        )

    return (
        <div className="mx-auto max-w-7xl space-y-6">
            <PartnerHeader user={user} />

            <AnimatePresence mode="wait" initial={false}>
                <motion.div
                    key={`${user.id}-${user.role}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{
                        duration: 0.3,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                >
                    {roleContent}
                </motion.div>
            </AnimatePresence>

            <UserActions />
            <OrderModal />
            <DeliveryStockModal />
        </div>
    )
}
