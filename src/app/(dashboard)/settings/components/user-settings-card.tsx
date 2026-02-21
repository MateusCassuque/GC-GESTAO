'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { User, Mail, Phone, Save, Upload, FileText } from 'lucide-react'
import { toast } from 'sonner'
import { UserSettings, userSettingsSchema } from '@/lib/validations/settings'
import { useForm } from 'react-hook-form'
import { UserRole } from '@prisma/client'
import { zodResolver } from '@hookform/resolvers/zod'
import { useUserStore } from '@/store'
import { Form, FormField, FormMessage } from '@/components/ui/form'
import { InputWithIcon, SelectWithIcon } from '@/components/lib'
import { UserCircleIcon } from '@heroicons/react/20/solid'



export function UserSettingsCard() {
    const [loading, setLoading] = useState(false)
    const { currentUser, loading: userLoading } = useUserStore()
    const form = useForm<UserSettings>({
        resolver: zodResolver(userSettingsSchema),
        defaultValues: {
            name: currentUser?.name || '',
            role: currentUser?.role as UserRole,
        }
    })

    const handleSubmit = async (data: React.FormEvent) => {
        data.preventDefault()
        setLoading(true)

        try {
            console.log(data)
            toast.success('Configurações salvas com sucesso!')
        } catch (error) {
            toast.error('Erro ao salvar configurações')
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <Card>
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
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-6 m-4">
                        {/* Avatar Section */}
                        <div className="flex items-center gap-4">
                            <Avatar className="h-20 w-20">
                                <AvatarImage src={currentUser?.image || ''} />
                                <AvatarFallback className="text-lg">
                                    {currentUser?.name?.charAt(0).toUpperCase() || 'MC'}
                                </AvatarFallback>
                            </Avatar>
                            {false && <Button variant="outline" size="sm">
                                <Upload className="h-4 w-4 mr-2" />
                                Alterar foto
                            </Button>}
                        </div>

                        {/* Form Fields */}
                        <div className="grid gap-4">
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
                                                readOnly
                                                not_edit
                                                id="name"
                                                placeholder="Seu nome completo"
                                                // className="pl-9"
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
                                        // className="pl-9"
                                        value={currentUser?.email}
                                        readOnly
                                    />
                                </div>
                            </div>

                            {/* <div className="grid gap-2">
                            <Label htmlFor="phone">Telefone</Label>
                            <div className="relative">
                                <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="phone"
                                    placeholder="(11) 99999-9999"
                                    className="pl-9"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>
                        </div> */}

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
                    </CardContent>

                    {false && <CardFooter className="flex justify-between">
                        <Button variant="outline" type="button">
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
                    </CardFooter>}
                </form>
            </Form>
        </Card>
    )
}