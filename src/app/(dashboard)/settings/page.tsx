'use client'

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { UserSettingsCard } from './components/user-settings-card'
import { StoreSettingsCard } from './components/store-settings-card'
import { StoreRegistrationCard } from './components/store-registration-card'
import { StorePlanCard } from './components/store-plan-card'
import { PlanModal } from '../(stores)/components/OrderModal/OrderModal'
import { useUserStore } from '@/store'
import { UserPrivaceSettingsCard } from './components/user-settings-privace-card'
import { Lock, Settings, Store, User } from 'lucide-react'
import { PageHeader } from '@/components/layout/PageHeader'

export default function SettingsPage() {
    const { currentUser, loading: userLoading } = useUserStore()
    // const [hasStore, setHasStore] = useState<boolean | null>(null)
    const [activeTab, setActiveTab] = useState(currentUser?.storeId ? 'user' : 'store')
    const admin = currentUser?.role === 'ADMIN'
    const gerente = currentUser?.role === 'STORE_OWNER'

    if (userLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
        )
    }

    return (
        <div className="mx-auto max-w-4xl space-y-6">
            <PageHeader
                icon={Settings}
                title="Configurações"
                description="Gerencie suas configurações pessoais e da sua loja"
            />

            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                <TabsList className={`grid w-full ${(admin || gerente) ? 'grid-cols-3' : 'grid-cols-2'} lg:w-100`}>
                    {currentUser ?
                        <>
                            {(admin || gerente) ? <TabsTrigger value="store">
                                <Store />
                                Loja
                            </TabsTrigger> : null}
                            <TabsTrigger value="user">
                                <User />
                                Usuário
                            </TabsTrigger>
                            <TabsTrigger value="pass">
                                <Lock />
                                Privacidade
                            </TabsTrigger>

                        </> : null
                    }
                </TabsList>

                <TabsContent value="store">
                    {currentUser?.storeId ? (
                        <div className="space-y-6">
                            <StoreSettingsCard />
                            <StorePlanCard />
                        </div>
                    ) : (
                        <StoreRegistrationCard />
                    )}
                </TabsContent>

                <TabsContent value="user">
                    <UserSettingsCard />
                </TabsContent>

                <TabsContent value="pass">
                    <UserPrivaceSettingsCard />
                </TabsContent>
            </Tabs>

            <PlanModal />
        </div>
    )
}