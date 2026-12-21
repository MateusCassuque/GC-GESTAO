'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Store, Building2, FileText, Mail, Phone, MapPin, Save, Pen } from 'lucide-react'
import { toast } from 'sonner'
import { StoreSettingsUpdate, storeSettingsSchemaUpdate } from '@/lib/validations/settings'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useStore, useUserStore } from '@/store'
import { Form, FormField } from '@/components/ui/form'
import { Textarea } from '@/components/ui/textarea'
import { UploadProfile } from '@/components/shared/imageUploadProfile'

export function StoreSettingsCard() {
    const { currentStore, loading, updateStore } = useStore()
    const [edit, setEdit] = useState(true)
    const form = useForm<StoreSettingsUpdate>({
        resolver: zodResolver(storeSettingsSchemaUpdate),
        defaultValues: {
            name: currentStore?.name || '',
            email: currentStore?.email || '',
            telefone: currentStore?.telefone || '',
            address: currentStore?.address || '',
            description: currentStore?.description || '',
            nif: currentStore?.nif || '',
        }
    })


    const handleSubmit = async (data: StoreSettingsUpdate) => {
        if (currentStore?.id) {
            await updateStore(currentStore.id, { ...data })
            toast.success('Configurações da loja salvas com sucesso!')
        } else toast.error('Erro ao salvar configurações da loja')
    }

    if (loading) {
        return (
            <Card>
                <CardContent className="py-10">
                    <div className="flex justify-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                    </div>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex min-w-0 flex-wrap items-center gap-2">
                    <Store className="h-5 w-5 shrink-0" />
                    Configurações da Loja
                </CardTitle>
                <CardDescription>
                    Gerencie as informações da sua loja e preferências regionais
                </CardDescription>

                <UploadProfile
                    image={currentStore?.logo}
                    isLogo
                />
            </CardHeader>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(handleSubmit)}>
                    <CardContent className="space-y-6">
                        <div className="grid gap-4 md:grid-cols-2">
                            {/* Informações Básicas */}
                            <div className="space-y-4 md:col-span-2 my-4 sm:my-6">
                                <h3 className="font-medium text-sm text-muted-foreground">INFORMAÇÕES DA EMPRESA</h3>
                                <div className="grid gap-6 md:grid-cols-2">
                                    <FormField
                                        name='name'
                                        control={form.control}
                                        render={({ field }) => (
                                            <div className="grid gap-2">
                                                <Label htmlFor="storeName">Nome da Loja *</Label>
                                                <div className="relative">
                                                    <Store className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                    <Input readOnly={edit}
                                                        {...field}
                                                        id="storeName"
                                                        placeholder="Minha Loja"
                                                        className={`pl-9 ${edit ? 'border-none' : ''}`}
                                                        required
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    />

                                    <FormField
                                        name='nif'
                                        control={form.control}
                                        render={({ field }) => (
                                            <div className="grid gap-2">
                                                <Label htmlFor="taxId">NIF</Label>
                                                <div className="relative">
                                                    <FileText className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                    <Input readOnly={edit}
                                                        {...field}
                                                        id="taxId"
                                                        placeholder="00.000.000/0000-00"
                                                        className={`pl-9 ${edit ? 'border-none' : ''}`}
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    />

                                    <FormField
                                        name='description'
                                        control={form.control}
                                        render={({ field }) => (
                                            <div className="grid gap-2">
                                                <Label htmlFor="legalName">Razão Social</Label>
                                                <div className="relative">
                                                    <Building2 className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                    <Textarea readOnly={edit}
                                                        {...field}
                                                        id="legalName"
                                                        placeholder="Razão Social"
                                                        className={`pl-9 ${edit ? 'border-none' : ''}`}
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    />
                                </div>
                            </div>

                            {/* Contato */}
                            <div className="space-y-4 md:col-span-2">
                                <h3 className="font-medium text-sm text-muted-foreground">CONTATO</h3>
                                <div className="grid gap-4 md:grid-cols-2">

                                    <FormField
                                        name='email'
                                        control={form.control}
                                        render={({ field }) => (
                                            <div className="grid gap-2">
                                                <Label htmlFor="storeEmail">E-mail *</Label>
                                                <div className="relative">
                                                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                    <Input readOnly={edit}
                                                        {...field}
                                                        id="storeEmail"
                                                        type="email"
                                                        placeholder="loja@email.com"
                                                        className={`pl-9 ${edit ? 'border-none' : ''}`}
                                                        required
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    />

                                    <FormField
                                        name='telefone'
                                        control={form.control}
                                        render={({ field }) => (
                                            <div className="grid gap-2">
                                                <Label htmlFor="storePhone">Telefone</Label>
                                                <div className="relative">
                                                    <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                    <Input readOnly={edit}
                                                        {...field}
                                                        id="storePhone"
                                                        placeholder="(11) 3333-3333"
                                                        className={`pl-9 ${edit ? 'border-none' : ''}`}
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    />
                                </div>
                            </div>

                            {/* Endereço */}
                            <div className="space-y-4 md:col-span-2">
                                <h3 className="font-medium text-sm text-muted-foreground">ENDEREÇO</h3>
                                <div className="grid gap-4">
                                    <FormField
                                        name='address'
                                        control={form.control}
                                        render={({ field }) => (
                                            <div className="grid gap-2">
                                                <Label htmlFor="address">Endereço</Label>
                                                <div className="relative">
                                                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                    <Input readOnly={edit}
                                                        {...field}
                                                        id="address"
                                                        placeholder="Rua, número, complemento"
                                                        className={`pl-9 ${edit ? 'border-none' : ''}`}
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    />
                                </div>
                            </div>

                            {/* Preferências Regionais */}
                            {/* <div className="space-y-4 md:col-span-2">
                                <h3 className="font-medium text-sm text-muted-foreground">PREFERÊNCIAS REGIONAIS</h3>

                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="currency">Moeda</Label>
                                        <select
                                            id="currency"
                                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2"
                                        >
                                            <option value="BRL">Real Brasileiro (R$)</option>
                                            <option value="USD">Dólar Americano (US$)</option>
                                            <option value="EUR">Euro (€)</option>
                                        </select>
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="timezone">Fuso Horário</Label>
                                        <select
                                            id="timezone"
                                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2"
                                        >
                                            <option value="America/Sao_Paulo">São Paulo (GMT-3)</option>
                                            <option value="America/Manaus">Manaus (GMT-4)</option>
                                            <option value="America/Fortaleza">Fortaleza (GMT-3)</option>
                                            <option value="America/Belem">Belém (GMT-3)</option>
                                        </select>
                                    </div>
                                </div>
                            </div> */}
                        </div>
                    </CardContent>

                    <CardFooter className={`mt-4 flex flex-wrap gap-2 sm:mt-6 ${edit ? 'justify-end' : 'justify-between'}`}>
                        {edit ? <Button type="button" disabled={loading} onClick={e => {
                            e.preventDefault()
                            setEdit(!edit)
                            form.setFocus('name')
                        }}>
                            <Pen className="h-4 w-4 mr-2" />
                            Editar
                        </Button> :
                            <>
                                <Button variant="outline" type="button" onClick={e => {
                                    e.preventDefault()
                                    setEdit(!edit)
                                }}>
                                    Cancelar
                                </Button>
                                <Button type="submit" disabled={loading}>
                                    {loading ? (
                                        'Salvando...'
                                    ) : (
                                        <>
                                            <Save className="h-4 w-4 mr-2" />
                                            Salvar alterações
                                        </>
                                    )}
                                </Button>
                            </>}

                    </CardFooter>
                </form>
            </Form>
        </Card>
    )
}