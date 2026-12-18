'use client'

import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { RefreshCw, UserRoundX } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useStore, useUsers } from '@/store'
import { cn } from '@/lib/utils'
import type { IUser, IUserAuth } from '@/types'
import { DeliveryStockModal } from '../../deliveryStock/components/deliveryStockModal'
import { OrderModal } from '../../orders/components/OrderModal/OrderModal'
import { PartnerAccessView } from '../../parceiros/[parceiroId]/components/partner-access-view'
import { PartnerCustomerView } from '../../parceiros/[parceiroId]/components/partner-customer-view'
import { PartnerDeliveryView } from '../../parceiros/[parceiroId]/components/partner-delivery-view'
import { PartnerSalesView } from '../../parceiros/[parceiroId]/components/partner-sales-view'
import { ProfileHero } from './profile-hero'
import { ProfileQuickLinks } from './profile-quick-links'

interface ProfileViewProps {
    user: Omit<IUserAuth, 'password'>
}

type LoadMode = 'initial' | 'silent' | 'manual'

function RoleActivity({ user }: { user: IUser }) {
    switch (user.role) {
        case 'DELIVERY':
            return <PartnerDeliveryView user={user} />
        case 'CUSTOMER':
            return <PartnerCustomerView user={user} />
        case 'STORE_SALES':
            return <PartnerSalesView user={user} />
        default:
            return <PartnerAccessView user={user} />
    }
}

function ProfileActivitySkeleton() {
    return (
        <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {Array.from({ length: 4 }).map((_, index) => (
                    <div
                        key={index}
                        className="surface rounded-2xl p-4"
                    >
                        <div className="flex items-center justify-between gap-2">
                            <Skeleton className="h-3 w-20" />
                            <Skeleton className="size-9 rounded-xl" />
                        </div>
                        <Skeleton className="mt-3 h-7 w-24" />
                        <Skeleton className="mt-2 h-3 w-32" />
                    </div>
                ))}
            </div>

            <div className="surface space-y-3 rounded-2xl p-5">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-3 w-64" />
                <div className="space-y-2 pt-2">
                    {Array.from({ length: 4 }).map((_, index) => (
                        <Skeleton
                            key={index}
                            className="h-12 w-full rounded-xl"
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

/**
 * Página de perfil para funções diferentes de ADMIN/STORE_OWNER: identidade,
 * atalhos ajustados à função e a actividade real do utilizador (entregas,
 * compras, vendas ou âmbito de acesso).
 */
export function ProfileView({ user }: ProfileViewProps) {
    const { currentParceiro, fetchUserById } = useUsers()
    const { currentStore } = useStore()

    const [busy, setBusy] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const ownUser =
        currentParceiro?.id === user.id ? currentParceiro : null

    const load = useCallback(
        async (mode: LoadMode = 'initial') => {
            if (!user.id) return
            const silent = mode !== 'initial'
            const notify = mode === 'manual'

            setBusy(true)
            if (!silent) setError(null)

            try {
                await fetchUserById(user.id, silent)
                const loaded = useUsers.getState().currentParceiro
                const ok = loaded?.id === user.id

                if (!ok) {
                    if (notify) {
                        toast.error('Não foi possível actualizar o perfil.')
                    } else if (!silent) {
                        setError(
                            'Não foi possível carregar os dados do teu perfil. Tenta novamente.'
                        )
                    }
                } else {
                    setError(null)
                    if (notify) toast.success('Perfil actualizado')
                }
            } catch {
                if (notify) {
                    toast.error('Não foi possível actualizar o perfil.')
                } else if (!silent) {
                    setError(
                        'Não foi possível carregar os dados do teu perfil. Tenta novamente.'
                    )
                }
            } finally {
                setBusy(false)
            }
        },
        [fetchUserById, user.id]
    )

    useEffect(() => {
        if (!user.id) return
        const existing = useUsers.getState().currentParceiro
        if (existing?.id === user.id) {
            void load('silent')
        } else {
            void load('initial')
        }
    }, [load, user.id])

    const storeName =
        ownUser?.store?.name ||
        user.store?.name ||
        currentStore?.name ||
        null
    const storeSlug = currentStore?.slug || null
    const refreshing = busy && Boolean(ownUser)

    return (
        <div className="mx-auto max-w-7xl space-y-5">
            <ProfileHero
                user={user}
                storeName={storeName}
                storeSlug={storeSlug}
                refreshing={refreshing}
                onRefresh={() => {
                    void load('manual')
                }}
            />

            <ProfileQuickLinks role={user.role} storeSlug={storeSlug} />

            <AnimatePresence mode="wait" initial={false}>
                {ownUser ? (
                    <motion.div
                        key={`activity-${ownUser.id}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{
                            duration: 0.3,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="space-y-5"
                    >
                        <RoleActivity user={ownUser} />
                        <OrderModal />
                        <DeliveryStockModal />
                    </motion.div>
                ) : error ? (
                    <motion.div
                        key="error"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{
                            duration: 0.3,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <div className="surface mx-auto flex max-w-xl flex-col items-center justify-center rounded-2xl px-6 py-10 text-center">
                            <span className="flex size-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                                <UserRoundX className="size-5" />
                            </span>
                            <h2 className="mt-3 text-base font-semibold tracking-tight">
                                Não foi possível carregar o perfil
                            </h2>
                            <p className="mt-1 max-w-sm text-xs leading-relaxed text-muted-foreground">
                                {error}
                            </p>
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                className="mt-4"
                                onClick={() => {
                                    void load('initial')
                                }}
                                disabled={busy}
                            >
                                <RefreshCw
                                    className={cn(
                                        'size-3.5',
                                        busy && 'animate-spin'
                                    )}
                                />
                                Tentar novamente
                            </Button>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <ProfileActivitySkeleton />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
