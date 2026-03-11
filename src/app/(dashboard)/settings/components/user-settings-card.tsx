'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { User, Mail, Phone, Save, Upload, FileText, UserPen, ArrowLeft, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { UserSettings, userSettingsSchema } from '@/lib/validations/settings'
import { useForm } from 'react-hook-form'
import { UserRole } from '@prisma/client'
import { zodResolver } from '@hookform/resolvers/zod'
import { useUsers, useUserStore } from '@/store'
import { Form, FormField, FormMessage } from '@/components/ui/form'
import { InputWithIcon, SelectWithIcon } from '@/components/lib'
import { UserCircleIcon } from '@heroicons/react/20/solid'
import { UploadProfile } from '@/components/shared/imageUploadProfile'
import { ShowImage } from '@/components/layout'



export function UserSettingsCard() {
    const [edit, setEdit] = useState(true)
    const { currentUser, authenticateUser } = useUserStore()
    const { saving: loading, updateUser } = useUsers()

    const form = useForm<UserSettings>({
        resolver: zodResolver(userSettingsSchema),
        defaultValues: {
            name: currentUser?.name || '',
            address: currentUser?.address || '',
            telefone: currentUser?.telefone || '',
            role: currentUser?.role as UserRole,
        }
    })

    const handleSubmit = async (data: UserSettings) => {
        if (currentUser?.id) {
            const res = await updateUser(currentUser.id, { ...data })

            if (!res) onCancel()
            await authenticateUser()
            setEdit(true)
            return
        }

        toast.warning('Não autorizado, actualiza a página, por favor')
    }

    const onCancel = () => {
        setEdit(true)
        form.setValue('name', currentUser?.name || '')
        form.setValue('address', currentUser?.address || '')
        form.setValue('telefone', currentUser?.telefone || '')
    }

    return (
        <Card className='mb-15'>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Dados do Usuário
                </CardTitle>
                <CardDescription>
                    Gerencie suas informações pessoais e preferências de acesso
                </CardDescription>
            </CardHeader>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(handleSubmit)}>
                    <CardContent className="space-y-6 m-4">
                        {/* Avatar Section */}
                        {/* <div className="flex items-center gap-4">
                            <Avatar className="h-20 w-20">
                                <AvatarImage src={currentUser?.image || ''} />
                                <AvatarFallback className="text-lg">
                                    {currentUser?.name?.charAt(0).toUpperCase() || 'MC'}
                                </AvatarFallback>
                            </Avatar>
                            {true && <Button variant="outline" size="sm">
                                <Upload className="h-4 w-4 mr-2" />
                                Alterar foto
                            </Button>}
                        </div> */}

                        <UploadProfile
                            image={currentUser?.image}
                        />

                        {/* Form Fields */}
                        <div className="grid gap-4 space-y-6">

                            <div className="sm:grid sm:grid-cols-2 gap-4 not-sm:space-y-6">
                                <FormField
                                    name='name'
                                    control={form.control}
                                    render={({ field }) => (
                                        <div className="grid gap-2">
                                            <Label htmlFor="name">Nome completo</Label>
                                            <div className="relative">
                                                {/* <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /> */}
                                                <InputWithIcon
                                                    icon={User}
                                                    readOnly={edit}
                                                    not_edit
                                                    id="name"
                                                    placeholder="Seu nome completo"
                                                    className=""
                                                    required
                                                    {...field}
                                                />
                                                <FormMessage />
                                            </div>
                                        </div>

                                    )}
                                />

                                <div className="grid gap-2">
                                    <Label htmlFor="email">E-mail</Label>
                                    <div className="relative">
                                        {/* <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /> */}
                                        <InputWithIcon
                                            icon={Mail}
                                            not_edit
                                            id="email"
                                            type="email"
                                            placeholder="seu@email.com"
                                            className=""
                                            value={currentUser?.email}
                                            readOnly
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="sm:grid sm:grid-cols-2 gap-4 not-sm:space-y-6">
                                <FormField
                                    name='telefone'
                                    control={form.control}
                                    render={({ field }) => (
                                        <div className="grid gap-2">
                                            <Label htmlFor="telefone">Telefone</Label>
                                            <div className="relative">
                                                {/* <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /> */}
                                                <InputWithIcon
                                                    icon={User}
                                                    readOnly={edit}
                                                    not_edit
                                                    id="telefone"
                                                    placeholder="+244 999 123 456"
                                                    className=""
                                                    required
                                                    {...field}
                                                />
                                                <FormMessage />
                                            </div>
                                        </div>

                                    )}
                                />
                                <FormField
                                    name='role'
                                    control={form.control}
                                    render={({ field }) => (
                                        <div className="grid gap-2">
                                            <Label htmlFor="role">Função no sistema</Label>
                                            <SelectWithIcon
                                                not_edit
                                                readonly
                                                icon={User}
                                                placeholder='Função no sistema'
                                                value={field.value}
                                                onChange={field.onChange}
                                                options={[
                                                    { value: "ADMIN", label: 'Administrador' },
                                                    { value: "STORE_OWNER", label: 'Gerente' },
                                                    { value: "DELIVERY", label: 'Entregado' },
                                                    { value: "STORE_SALES", label: 'Vendedor' },
                                                    { value: "STORE_STAFF", label: 'Parceiro' },
                                                    { value: "CUSTOMER", label: 'Cliente' },
                                                    { value: "STORE_STOCK", label: 'Estoque' }
                                                ]}
                                            />
                                        </div>
                                    )}
                                />
                            </div>

                            <FormField
                                name='address'
                                control={form.control}
                                render={({ field }) => (
                                    <div className="grid gap-2">
                                        <Label htmlFor="telefone">Endereço</Label>
                                        <div className="relative">
                                            {/* <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /> */}
                                            <InputWithIcon
                                                icon={User}
                                                readOnly={edit}
                                                not_edit
                                                id="address"
                                                placeholder="Luanda, Angola"
                                                className=""
                                                required
                                                {...field}
                                            />
                                            <FormMessage />
                                        </div>
                                    </div>

                                )}
                            />
                        </div>
                    </CardContent>

                    {!edit ?
                        <CardFooter className="flex justify-between">
                            <Button variant="outline" type="button" disabled={loading} onClick={(e) => {
                                e.preventDefault()
                                onCancel()
                            }}>
                                <ArrowLeft />
                                Cancelar
                            </Button>
                            <Button type="submit" disabled={loading}>
                                {loading ? (
                                    <>
                                        Salvando...
                                        <Loader2 className="animate-spin h-4 w-4 mr-2" />
                                    </>
                                ) : (
                                    <>
                                        <Save className="h-4 w-4 mr-2" />
                                        Salvar
                                    </>
                                )}
                            </Button>
                        </CardFooter> :
                        <CardFooter className="flex justify-end">
                            <Button type="submit" variant={'secondary'} onClick={(e) => {
                                e.preventDefault()
                                setEdit(false)
                                form.setFocus('name')
                            }}>
                                Editar Infomações
                                <UserPen className="h-4 w-4 mr-2" />
                            </Button>
                        </CardFooter>
                    }

                </form>
            </Form>
        </Card>
    )
}