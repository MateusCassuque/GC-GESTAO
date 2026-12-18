'use client'

import { useEffect } from 'react'
import { useStore, useUserStore } from '@/store'
import { LogoLoading } from '@/components/layout'
import DashboardComponent from './components/Admin'
import DashboardPage from '../(stores)/dashboard'
import Panding from './components/pandingAlert'
import { usePayments } from '@/store/plan'
import { DefaultPasswordBanner } from './components/default-password-banner'
import { ProfileView } from './components/profile-view'

export default function HomePageProfile() {
    const { currentUser, loading } = useUserStore()
    const { currentStore } = useStore()
    const { fetchPaymentByStore, isLoading } = usePayments()

    const role = currentUser?.role
    const isOwner = role === 'STORE_OWNER'
    const isAdmin = role === 'ADMIN'

    useEffect(() => {
        if (isOwner && currentStore?.id) fetchPaymentByStore(currentStore.id)
    }, [isOwner, currentStore?.id, fetchPaymentByStore])

    if (loading || (isOwner && isLoading)) return <LogoLoading />
    if (!currentUser) return null

    return (
        <>
            {currentUser.isDefault ? (
                <div className="mx-auto max-w-7xl pb-5">
                    <DefaultPasswordBanner />
                </div>
            ) : null}

            {isAdmin ? (
                <DashboardComponent />
            ) : isOwner ? (
                currentStore?.isActive !== false ? (
                    <DashboardPage />
                ) : (
                    <div className="flex min-h-screen w-full items-center justify-center">
                        <Panding />
                    </div>
                )
            ) : (
                <ProfileView user={currentUser} />
            )}
        </>
    )
}
