'use client'

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { UserSettingsCard } from './components/user-settings-card'
import { StoreSettingsCard } from './components/store-settings-card'
import { StoreRegistrationCard } from './components/store-registration-card'
import { useUserStore } from '@/store'

export default function SettingsPage() {
    const { currentUser, loading: userLoading } = useUserStore()
    const [hasStore, setHasStore] = useState<boolean | null>(null)
    const [activeTab, setActiveTab] = useState(currentUser?.storeId ? 'user' : 'store')


    if (userLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
        )
    }

    return (
        <div className="container mx-auto py-10 px-4 max-w-4xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold">Configurações</h1>
                <p className="text-muted-foreground mt-2">
                    Gerencie suas configurações pessoais e da sua loja
                </p>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                <TabsList className="grid w-full grid-cols-2 lg:w-100">
                    <TabsTrigger value="user">Dados do Usuário</TabsTrigger>
                    {currentUser && (currentUser.role === 'ADMIN' || currentUser?.role === 'STORE_OWNER') ? <TabsTrigger value="store">
                        {currentUser?.storeId ? 'Configurações da Loja' : 'Registrar Loja'}
                    </TabsTrigger> : null}
                </TabsList>

                <TabsContent value="store">
                    {currentUser?.storeId ? (
                        <StoreSettingsCard />
                    ) : (
                        <StoreRegistrationCard />
                    )}
                </TabsContent>

                <TabsContent value="user">
                    <UserSettingsCard />
                </TabsContent>
            </Tabs>
        </div>
    )
}