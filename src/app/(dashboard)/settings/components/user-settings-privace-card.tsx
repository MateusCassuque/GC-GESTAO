'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { User, Mail, Phone, Save, Upload, FileText, UserPen, ArrowLeft, Loader2, Lock } from 'lucide-react'
import { toast } from 'sonner'
import { UserPassword, userPasswordSchema } from '@/lib/validations/settings'
import { useForm } from 'react-hook-form'
import { UserRole } from '@prisma/client'
import { zodResolver } from '@hookform/resolvers/zod'
import { useUsers, useUserStore } from '@/store'
import { Form, FormField, FormMessage } from '@/components/ui/form'
import { InputWithIcon, SelectWithIcon } from '@/components/lib'
import { UserCircleIcon } from '@heroicons/react/20/solid'
import { UploadProfile } from '@/components/shared/imageUploadProfile'
import { ShowImage } from '@/components/layout'



export function UserPrivaceSettingsCard() {
    const [edit, setEdit] = useState(true)
    const { currentUser, authenticateUser } = useUserStore()
    const { saving: loading, updateUser } = useUsers()

    const form = useForm<UserPassword>({
        resolver: zodResolver(userPasswordSchema),
        defaultValues: {
            password: '',
            passwordConfirm: '',
        }
    })

    const handleSubmit = async (data: UserPassword) => {
        if (currentUser?.id) {
            if (data.password != data.passwordConfirm) {
                form.setValue('passwordConfirm', '')
                form.setFocus('passwordConfirm')
                return toast.error('As Senhas não são iguais')
            }

            await updateUser(currentUser.id, { password: data.password })
            onCancel()
            return
        }

        toast.warning('Não autorizado, actualiza a página, por favor')
    }

    const onCancel = () => {
        setEdit(true)
        form.setValue('password', '')
        form.setValue('passwordConfirm', '')
    }

    return (
        <Card className='mb-15'>
            <CardHeader>
                <CardTitle className="flex min-w-0 flex-wrap items-center gap-2">
                    <User className="h-5 w-5 shrink-0" />
                    Dados de Privacidade
                </CardTitle>
                <CardDescription className={`${currentUser?.isDefault ? 'text-orange-400 text-center p-4' : ''}`}>
                    {currentUser?.isDefault ? '⚠ A tua palavra passe actual é a padrão do sistema (tudoAqui123#). Altere-a imediatamente' : 'Gerencie suas informações e preferências de acesso'}
                </CardDescription>
            </CardHeader>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(handleSubmit)}>
                    <CardContent className="space-y-4 sm:space-y-6">
                        {/* Form Fields */}
                        <div className="grid gap-4 space-y-4 sm:space-y-6">

                            {edit ? null : <div className="sm:grid sm:grid-cols-2 gap-4 not-sm:space-y-6">
                                <FormField
                                    name='password'
                                    control={form.control}
                                    render={({ field }) => (
                                        <div className="grid gap-2">
                                            <Label htmlFor="name">Nova Palavra Passe</Label>
                                            <div className="relative">
                                                <InputWithIcon
                                                    icon={Lock}
                                                    readOnly={edit}
                                                    not_edit
                                                    password
                                                    id="name"
                                                    placeholder="SeuNome124#@"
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
                                    name='passwordConfirm'
                                    control={form.control}
                                    render={({ field }) => (
                                        <div className="grid gap-2">
                                            <Label htmlFor="name">Confirma Palavra Passe</Label>
                                            <div className="relative">
                                                <InputWithIcon
                                                    icon={Lock}
                                                    readOnly={edit}
                                                    not_edit
                                                    password
                                                    id="name"
                                                    placeholder="SeuNome124#@"
                                                    className=""
                                                    required
                                                    {...field}
                                                />
                                                <FormMessage />
                                            </div>
                                        </div>

                                    )}
                                />
                            </div>}
                        </div>
                    </CardContent>

                    {!edit ?
                        <CardFooter className="flex flex-wrap justify-between gap-2">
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
                        <CardFooter className="">
                            <Button type="submit" variant={'secondary'} className='w-full' onClick={(e) => {
                                e.preventDefault()
                                setEdit(false)
                                form.setFocus('password')
                            }}>
                                Alterar Palavra Passe
                                <UserPen className="h-4 w-4 mr-2" />
                            </Button>
                        </CardFooter>
                    }

                </form>
            </Form>
        </Card>
    )
}