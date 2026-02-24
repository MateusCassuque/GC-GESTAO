'use client'
import { useState } from 'react'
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
import { ArrowBigRightDash, FilePlus, FileText, Loader2, Lock, LockKeyholeOpen, Mail, MapPin, Pen, Phone, Save, Trash2, UserPen, UserPlus, Users2 } from 'lucide-react'
import { Form, FormDescription, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { userRegisterSchema, USerRegisterType } from '@/lib/validations/user'
import { zodResolver } from '@hookform/resolvers/zod'
import { useStore } from '@/store/store'
import { useUsers } from '@/store'
import { toast } from 'sonner'
import { UserRole } from '@prisma/client'

interface UserActionsProps {
    user?: IUser
}

export const UserActions: React.FC<UserActionsProps> = ({ user }) => {
    const { currentStore } = useStore()
    const { currentParceiro, saving, createUser, updateUser } = useUsers()
    const [open, setOpen] = useState(false)
    const [password, setPassword] = useState('')

    const form = useForm<USerRegisterType>({
        resolver: zodResolver(userRegisterSchema),
        defaultValues: {
            name: user?.name || '',
            role: user?.role,
            email: user?.email || '',
            address: user?.address || '',
            telefone: user?.telefone || '',
        }
    })


    const handleSave = async (data: USerRegisterType) => {
        const storeId = currentStore?.id
        if (storeId) {
            const res = await createUser(storeId, {
                ...data
            })
            if (res) {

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

    const handleDeactivate = async (data: any) => {
        console.table(data)
        // if (!user) return
        // try {
        //     setLoading(true)
        //     await axios.delete(`/api/users/${user.id}`)
        //   ()
        //     setOpen(false)
        // } catch (err) {
        //     console.error(err)
        // } finally {
        //     setLoading(false)
        // }
    }

    const handleCancel = async () => {
        form.setValue('address', '')
        form.setValue('email', '')
        form.setValue('name', '')
        form.setValue('role', 'DELIVERY')
        form.setValue('telefone', '')
        setOpen(false)
    }

    return (
        <>
            <Button onClick={() => setOpen(true)} size="sm">
                {user ? 'Editar' : 'Novo Parceiro'}
                {user ? <UserPen /> : <UserPlus />}
            </Button>

            <Dialog open={open} onOpenChange={handleCancel} modal>
                <DialogContent className='w-full m-0 p-0'>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.25 }}
                        className="bg-white dark:bg-slate-800 rounded-md p-6 shadow-lg w-full mx-auto"
                    >
                        <DialogHeader className='w-full'>
                            <DialogTitle>{user ? 'Editar Registro de Pessoal 📝' : 'Novo Registro de Pessoal ✅'}</DialogTitle>
                        </DialogHeader>

                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(handleSave)} >
                                <div className="space-y-4 mt-4 max-w-md">


                                    <FormField
                                        name="name"
                                        control={form.control}
                                        render={({ field }) => (
                                            <FormItem>
                                                <InputWithIcon
                                                    {...field}
                                                    icon={FileText}
                                                    not_edit
                                                    className=''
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
                                                    {...field}
                                                    icon={Phone}
                                                    className=''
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
                                                    {...field}
                                                    className=''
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
                                            <FormItem className=''>
                                                <InputWithIcon
                                                    {...field}
                                                    icon={MapPin}
                                                    className=''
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
                                                />
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />


                                </div>


                                <DialogFooter className="flex justify-between mt-4">
                                    {user && (
                                        <Button
                                            variant="destructive"
                                            // onClick={handleDeactivate}
                                            disabled={saving}
                                        >
                                            Desativar
                                            <Trash2 />
                                        </Button>
                                    )}

                                    <Button
                                        // onClick={handleSave}
                                        disabled={saving}>
                                        Salvar
                                        {saving ? <Loader2 className='animate-spin' /> : <Save />}
                                    </Button>
                                </DialogFooter>
                            </form>
                        </Form>
                    </motion.div>
                </DialogContent>
            </Dialog>
        </>
    )
}