'use client'
import { useEffect, useState } from 'react'
// import { User, UserRole } from './useUsers'
import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter
} from '@/components/ui/dialog'
// import axios from 'axios'
import { motion } from 'framer-motion'
import { IUser } from '@/types'
import { InputWithIcon, SelectWithIcon } from '@/components/lib'
import { ArrowBigRightDash, Check, Copy, Eye, FilePlus, FileText, Loader2, Lock, LockKeyhole, LockKeyholeOpen, Mail, MapPin, Pen, Phone, Save, Trash2, UserPen, UserPlus, Users2 } from 'lucide-react'
import { Form, FormDescription, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { passwordSchema, passwordType, userRegisterSchema, USerRegisterType } from '@/lib/validations/user'
import { zodResolver } from '@hookform/resolvers/zod'
import { useStore } from '@/store/useStore'
import { useUsers, useUserStore } from '@/store'
import { toast } from 'sonner'
import { UserRole } from '@prisma/client'
import { copyObjectPretty, formatDate } from '@/lib/utils'
import { CriptPassword } from '@/lib/criptPass'

interface UserActionsProps {
    userId: string
}

export const ShowUser: React.FC<UserActionsProps> = ({userId}) => {
    const { currentStore } = useStore()
    const { currentUser } = useUserStore()
    const { openModal, mode, saving, currentParceiro, CloseModal, createUser, updateUser } = useUsers()
    const [copy, setCopy] = useState(false)

    const form = useForm<USerRegisterType>({
        resolver: zodResolver(userRegisterSchema),
        defaultValues: {
            name: currentParceiro?.name || '',
            role: currentParceiro?.role,
            email: currentParceiro?.email || '',
            address: currentParceiro?.address || '',
            telefone: currentParceiro?.telefone || '',
        }
    })

    const formPassword = useForm<passwordType>({
        resolver: zodResolver(passwordSchema),
        defaultValues: {
            password: currentParceiro?.name || '',
            confirmePassword: currentParceiro?.role,
        }
    })

    const handleSave = async (data: USerRegisterType) => {
        const storeId = currentStore?.id
        if (storeId && (mode === 'create' || (mode === 'Edit' && currentParceiro?.id))) {
            const res = mode === 'create'
                ? await createUser(storeId, { ...data })
                : await updateUser(currentParceiro?.id || '', { ...data })

            if (res && mode === 'create') {
                form.setValue('telefone', '')
                form.setValue('name', '')
                form.setValue('email', '')
                form.setValue('address', '')
            }

            form.setValue('email', '')
            return
        }
        toast.warning('Usuário não fornecido❌')
    }

    const handleSavePassword = async (data: passwordType) => {
        const { password, confirmePassword } = data
        const criptedPassword = CriptPassword(password)

        if (currentUser?.role != 'ADMIN' && currentUser?.role != 'STORE_OWNER')
            return toast.warning('Usuário não autorizado')

        if (password != confirmePassword)
            return toast.error('Senhas diferentes')

        if (mode === 'password' && currentParceiro?.id) {
            await updateUser(currentParceiro?.id || '', { password: criptedPassword })
            return CloseModal()
        }
    }

    const handleCancel = async () => {
        form.setValue('address', '')
        form.setValue('email', '')
        form.setValue('name', '')
        form.setValue('role', 'DELIVERY')
        form.setValue('telefone', '')
        CloseModal()
    }

    useEffect(() => {
        if ((mode === 'Edit' || mode === 'view') && currentParceiro) {
            form.setValue('telefone', currentParceiro?.telefone || '')
            form.setValue('address', currentParceiro?.address || '')
            form.setValue('email', currentParceiro?.email || '')
            form.setValue('name', currentParceiro?.name || '')
            form.setValue('role', currentParceiro?.role || '')
        } else {
            form.setValue('telefone', '')
            form.setValue('address', '')
            form.setValue('email', '')
            form.setValue('name', '')

            formPassword.setValue('password', '')
            formPassword.setValue('confirmePassword', '')
        }
    }, [mode, openModal])


    return (
        <Dialog open={openModal} onOpenChange={handleCancel} modal>
            <DialogContent className='w-full m-0 p-0'>
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    className="mx-auto w-full rounded-xl border border-border bg-card p-6 shadow-lg"
                >
                    <DialogHeader className='w-full border-b p-3 mb-10'>
                        <DialogTitle>{mode === 'Edit' ? <div className='flex gap-2 items-center'><UserPen />Editar Registro 📝</div>
                            : mode === 'create' ? <div className='flex gap-2 items-center'><UserPlus />Novo Registro</div>
                                : mode === 'view' ? <div className="flex gap-2 items-center"><Eye />Informações do Parceiro</div>
                                    : <div className="flex gap-2 items-center"><LockKeyhole />Definir Senha</div>
                        }</DialogTitle>
                    </DialogHeader>

                    {mode != 'password'
                        ? <Form {...form}>
                            <form onSubmit={form.handleSubmit(handleSave)} >
                                <div className="space-y-4 mt-4 max-w-md">
                                    <FormField
                                        name="name"
                                        control={form.control}
                                        render={({ field }) => (
                                            <FormItem>
                                                <InputWithIcon
                                                    readOnly={mode === 'view'}
                                                    {...field}
                                                    icon={FileText}
                                                    not_edit
                                                    className={`${mode === 'view' ? 'border-none shadow-none' : ''}`}
                                                    placeholder="Nome"
                                                />
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        name="telefone"
                                        control={form.control}
                                        render={({ field }) => (
                                            <FormItem>
                                                <InputWithIcon
                                                    readOnly={mode === 'view'}
                                                    {...field}
                                                    icon={Phone}
                                                    className={`${mode === 'view' ? 'border-none shadow-none' : ''}`}
                                                    not_edit
                                                    placeholder="Telefone"
                                                />

                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        name="email"
                                        control={form.control}
                                        render={({ field }) => (
                                            <FormItem>

                                                <InputWithIcon
                                                    readOnly={mode === 'view'}
                                                    {...field}
                                                    className={`${mode === 'view' ? 'border-none shadow-none' : ''}`}
                                                    icon={Mail}
                                                    not_edit
                                                    placeholder="Email"
                                                />
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        name="address"
                                        control={form.control}
                                        render={({ field }) => (
                                            <FormItem className={`${mode === 'view' ? 'border-none shadow-none' : ''}`}>
                                                <InputWithIcon
                                                    readOnly={mode === 'view'}
                                                    {...field}
                                                    icon={MapPin}
                                                    className={`${mode === 'view' ? 'border-none shadow-none' : ''}`}
                                                    not_edit
                                                    placeholder="Endereço"
                                                />
                                                {/* <FormDescription>Palavra Passe sugerida, podes alterar mais tarde.</FormDescription> */}
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        name="role"
                                        control={form.control}
                                        render={({ field }) => (
                                            <FormItem>
                                                <SelectWithIcon
                                                    {...field}
                                                    icon={Users2}
                                                    options={[{ label: 'Parceiro'.toUpperCase(), value: 'STORE_STAFF' }, { label: 'Entregador'.toUpperCase(), value: 'DELIVERY' },
                                                    { label: 'Cliente'.toUpperCase(), value: 'CUSTOMER' }, { label: 'Vendedor'.toUpperCase(), value: 'STORE_SALES' },
                                                    { label: 'Stocker'.toUpperCase(), value: 'STORE_STOCK' }
                                                    ]}
                                                    placeholder='Filtrar por'
                                                    not_edit
                                                    readonly={mode === 'view'}

                                                />
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />


                                </div>

                                <DialogFooter className="flex justify-between mt-4">
                                    {(mode === 'Edit' || mode === 'create')
                                        ? <Button
                                            type='submit'
                                            disabled={saving}>
                                            Salvar
                                            {saving ? <Loader2 className='animate-spin' /> : <Save />}
                                        </Button>
                                        : <Button
                                            type='button'
                                            variant={'secondary'}
                                            className='cursor-pointer'
                                            onPointerLeave={() => {
                                                setCopy(false)
                                            }}
                                            onClick={e => {
                                                e.stopPropagation()
                                                e.preventDefault()
                                                copyObjectPretty({
                                                    nome: currentParceiro?.name || '',
                                                    telefone: currentParceiro?.telefone || '',
                                                    email: currentParceiro?.email || '',
                                                    Endereço: currentParceiro?.address || '',
                                                    Estado: currentParceiro?.status || '',
                                                    Registrado_em: formatDate(currentParceiro?.createdAt || ''),
                                                    Actualizado_em: formatDate(currentParceiro?.updatedAt || '')
                                                })
                                                setCopy(true)
                                            }}>
                                            <span className="">Cópiar</span>
                                            {!copy ? <Copy /> : <Check />}
                                        </Button>
                                    }

                                </DialogFooter>
                            </form>
                        </Form>

                        : <Form {...formPassword}>
                            <form onSubmit={formPassword.handleSubmit(handleSavePassword)} >
                                {currentParceiro?.name}
                                <div className="space-y-4 mt-4 max-w-md">
                                    <FormField
                                        name="password"
                                        control={formPassword.control}
                                        render={({ field }) => (
                                            <FormItem>
                                                <InputWithIcon
                                                    {...field}
                                                    icon={LockKeyhole}
                                                    password
                                                    not_edit
                                                    className={``}
                                                    placeholder="Nova Palavra Passe"
                                                />
                                                <FormMessage />
                                                <FormDescription>Cria uma Senha passe segura</FormDescription>
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        name="confirmePassword"
                                        control={formPassword.control}
                                        render={({ field }) => (
                                            <FormItem>
                                                <InputWithIcon
                                                    password
                                                    {...field}
                                                    icon={LockKeyhole}
                                                    className={``}
                                                    not_edit
                                                    placeholder="Confirma Palavra Passe"
                                                />

                                                <FormMessage />
                                                <FormDescription>Repita a Senha para confirmar</FormDescription>
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <DialogFooter className="flex justify-between mt-4">
                                    <Button
                                        type='submit'
                                        disabled={saving}>
                                        Salvar
                                        {saving ? <Loader2 className='animate-spin' /> : <Save />}
                                    </Button>
                                </DialogFooter>
                            </form>
                        </Form>}
                </motion.div>
            </DialogContent>
        </Dialog>
    )
}