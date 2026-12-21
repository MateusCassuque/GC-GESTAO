'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Store, Building2, FileText, Mail, Phone, MapPin, CheckCircle, ArrowLeft, Save, Loader2, ArrowRight } from 'lucide-react'
import { toast } from 'sonner'
import { StoreSettings1, StoreSettings2, storeSettingsSchema1, storeSettingsSchema2 } from '@/lib/validations/settings'
import { useStore, useUserStore } from '@/store'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormField, FormMessage } from '@/components/ui/form'
import { InputWithIcon, TextAreaWithIcon } from '@/components/lib'
import { useRouter } from 'next/navigation'
import Pricing, { IPlan } from '@/app/(home)/components/landing/pricing'


export function StoreRegistrationCard() {
    const [step, setStep] = useState(1)
    const { currentUser, authenticateUser } = useUserStore()
    const [selected, setSelected] = useState<IPlan>()
    const { currentStore, loading, createStore, currentStoreData, setCurrentStore } = useStore()
    const route = useRouter()
    const formStep1 = useForm<StoreSettings1>({
        resolver: zodResolver(storeSettingsSchema1),
        defaultValues: {
            name: currentStore?.name || '',
            description: currentStore?.description || '',
            nif: currentStore?.nif || '',
        }
    })

    const formStep2 = useForm<StoreSettings2>({
        resolver: zodResolver(storeSettingsSchema2),
        defaultValues: {
            email: currentStore?.email || '',
            telefone: currentStore?.telefone || '',
            address: currentStore?.address || '',
        }
    })

    const handleSubmit1 = async (data: StoreSettings1) => {

        try {
            await setCurrentStore({
                name: data.name,
                description: data.description,
                nif: data.nif,
            })
            setStep(step + 1)
        } catch (error) {
            toast.error('Erro ao registrar loja')
            console.error(error)
        }
    }

    const handleSubmit2 = async (data: StoreSettings2) => {

        try {
            await setCurrentStore({
                address: data.address,
                email: data.email,
                telefone: data.telefone,
            })
            setStep(step + 1)
        } catch (error) {
            toast.error('Erro ao registrar loja')
            console.error(error)
        }
    }

    const handleSave = async () => {
        if (!currentUser?.id) return toast.error('Usuário não autenticado❌')

        const response = await createStore({
            name: currentStoreData?.name || '',
            description: currentStoreData?.description,
            planId: selected?.id || '',
            ...currentStoreData
        }, currentUser.id)

        if (response) {
            await authenticateUser()
            return
        }

        setStep(1)
        return
    }

    const handleSelectPlan = (plan: IPlan) => {
        setSelected(plan)
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex min-w-0 flex-wrap items-center gap-2">
                    <Store className="h-5 w-5 shrink-0" />
                    Registrar Nova Loja
                </CardTitle>
                <CardDescription>
                    Preencha os dados abaixo para começar a usar o sistema
                </CardDescription>
            </CardHeader>

            {/* Progress Steps */}
            <div className="mx-4 flex flex-wrap items-center justify-between gap-2 sm:mx-6">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex items-center">
                        <div className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-sm font-medium 
                                    ${step >= i ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                            {step > i ? <CheckCircle className="h-4 w-4" /> : i}
                        </div>
                        {i < 3 && (<div className={`w-6 h-1 mx-1 sm:w-16 sm:mx-2 ${step > i ? 'bg-primary' : 'bg-muted'}`} />)}</div>))}
            </div>

            <Form {...formStep1} key={'formStep1'}>
                <form onSubmit={formStep1.handleSubmit(handleSubmit1)}>
                    {/* Step 1: Informações Básicas */}
                    {step === 1 && (
                        <>
                            <CardContent className="space-y-6">
                                <div className="mb-4 space-y-4 sm:mb-6">
                                    <h3 className="font-medium mb-10">Informações Básicas</h3>

                                    <div className="grid gap-4">
                                        <FormField
                                            name='name'
                                            control={formStep1.control}
                                            render={({ field }) => (
                                                <div className="grid gap-2">
                                                    <Label htmlFor="storeName">Nome da Loja *</Label>
                                                    <div className="relative">
                                                        <InputWithIcon
                                                            not_edit
                                                            {...field}
                                                            icon={Store}
                                                            id="storeName"
                                                            placeholder="Minha Loja"
                                                            required
                                                        />
                                                    </div>
                                                </div>
                                            )}
                                        />

                                        <FormField
                                            name='nif'
                                            control={formStep1.control}
                                            render={({ field }) => (
                                                <div className="grid gap-2">
                                                    <Label htmlFor="nif">NIF da Empresa</Label>
                                                    <div className="relative">
                                                        <InputWithIcon
                                                            not_edit
                                                            icon={FileText}
                                                            {...field}
                                                            id="nif"
                                                            placeholder="Número de Identificação Fiscal, caso tenha!"
                                                        />
                                                    </div>
                                                </div>
                                            )}
                                        />

                                        <FormField
                                            name='description'
                                            control={formStep1.control}
                                            render={({ field }) => (
                                                <div className="grid gap-2">
                                                    <Label htmlFor="description">Razão Social</Label>
                                                    <div className="relative">
                                                        <TextAreaWithIcon
                                                            not_edit
                                                            icon={Building2}
                                                            id="description"
                                                            {...field}
                                                            placeholder="O quê a tua empresa faz (descrição) ?"
                                                        />
                                                    </div>
                                                </div>
                                            )}
                                        />
                                    </div>
                                </div>
                            </CardContent>

                            <CardFooter className="flex flex-wrap justify-end gap-2">
                                <Button type="submit">
                                    Próximo
                                    <ArrowRight />
                                </Button>
                            </CardFooter>
                        </>
                    )}
                </form>
            </Form>

            <Form {...formStep2} key={'formStep2'}>
                <form onSubmit={formStep2.handleSubmit(handleSubmit2)}>
                    {/* Step 2: Contato e Endereço */}
                    {step === 2 && (
                        <>
                            <CardContent className="space-y-6 mb-6">
                                <div className="space-y-4">
                                    <h3 className="font-medium mb-10">Contato e Endereço</h3>

                                    <div className="grid gap-4">
                                        <FormField
                                            name='email'
                                            control={formStep2.control}
                                            render={({ field }) => (
                                                <div className="grid gap-2">
                                                    <Label htmlFor="storeEmail">E-mail *</Label>
                                                    <div className="relative">
                                                        <InputWithIcon
                                                            {...field}
                                                            icon={Mail}
                                                            id="storeEmail"
                                                            type="email"
                                                            placeholder="loja@email.com"
                                                            required
                                                        />
                                                        <FormMessage />
                                                    </div>
                                                </div>
                                            )}
                                        />

                                        <FormField
                                            name='telefone'
                                            control={formStep2.control}
                                            render={({ field }) => (
                                                <div className="grid gap-2">
                                                    <Label htmlFor="storePhone">Telefone</Label>
                                                    <div className="relative">
                                                        <InputWithIcon
                                                            icon={Phone}
                                                            {...field}
                                                            id="storePhone"
                                                            placeholder="(+244) 999 999 999"
                                                        />
                                                        <FormMessage />
                                                    </div>
                                                </div>
                                            )}
                                        />

                                        <FormField
                                            name='address'
                                            control={formStep2.control}
                                            render={({ field }) => (

                                                <div className="grid gap-2">
                                                    <Label htmlFor="address">Endereço</Label>
                                                    <div className="relative">
                                                        <InputWithIcon
                                                            icon={MapPin}
                                                            {...field}
                                                            id="address"
                                                            placeholder="Rua, número, complemento"
                                                        />
                                                        <FormMessage />
                                                    </div>
                                                </div>
                                            )}
                                        />
                                    </div>
                                </div>
                            </CardContent>

                            <CardFooter className="flex flex-wrap justify-between gap-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setStep(step - 1)}
                                >
                                    <ArrowLeft />
                                    Anterior
                                </Button>

                                <Button type="submit">
                                    Próximo
                                    <ArrowRight />
                                </Button>
                            </CardFooter>
                        </>
                    )}

                </form>
            </Form>

            {/* Step 3: Planos */}
            {step === 3 && (
                <>
                    <CardContent className="space-y-6 mb-6">
                        <div className="space-y-4">
                            <h3 className="font-medium mb-10">Escolha o melhor plano para você</h3>
                            <div className="grid gap-4">
                                <Pricing onSelect={handleSelectPlan} />
                            </div>
                        </div>
                    </CardContent>

                    <CardFooter className="flex justify-between">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setStep(step - 1)}
                        >
                            <ArrowLeft />
                            Anterior
                        </Button>

                        <Button type="button" onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            if (!selected) return toast.warning('Seleciona um plano.')
                            setStep(step + 1)
                        }}>
                            Próximo
                            <ArrowRight />
                        </Button>
                    </CardFooter>
                </>
            )}


            {/* Step 3: Preferências */}
            {step === 4 && (
                <div className="mx-0 mb-5 flex flex-col items-center justify-center space-y-2 sm:mx-4">
                    <h3 className="font-medium">Finalizar Registro</h3>

                    <div className="grid gap-4">
                        <p className="text-center text-muted-foreground">Verifica se todas as informações estão correctas antes de salva📝</p>
                    </div>

                    <CardFooter className="flex flex-wrap gap-3 sm:gap-6">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setStep(step - 1)}
                            disabled={loading}
                        >
                            <ArrowLeft />
                            Anterior
                        </Button>

                        <Button disabled={loading} onClick={handleSave} type='button'>
                            {loading ? 'Registrando...' : 'Registrar Loja'}
                            {loading ? <Loader2 className='animate-spin' /> : <Save />}
                        </Button>
                    </CardFooter>
                </div>
            )}

        </Card>
    )
}