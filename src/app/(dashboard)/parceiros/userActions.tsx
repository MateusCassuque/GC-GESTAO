'use client'
import { useState, useEffect } from 'react'
// import { User, UserRole } from './useUsers'
import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
// import axios from 'axios'
import { motion } from 'framer-motion'
import { UserRole } from '@prisma/client'
import { IUser } from '@/types'
import { InputWithIcon, SelectWithIcon } from '@/components/lib'
import { ArrowBigRightDash, FileText, Keyboard, Lock, LockKeyholeOpen, Mail, Phone, Users2 } from 'lucide-react'
import { Form, FormDescription, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { userRegisterSchema, USerRegisterType } from '@/lib/validations/user'
import { zodResolver } from '@hookform/resolvers/zod'
import { useStore } from '@/store/store'
import { useUsers } from '@/store'

interface UserActionsProps {
    user?: IUser
}

export const UserActions: React.FC<UserActionsProps> = ({ user }) => {
    const { currentStore } = useStore()
    const { currentParceiro, loading, createUser, updateUser } = useUsers()
    const [open, setOpen] = useState(false)
    const [password, setPassword] = useState('')
    const [isOk, setIsOk] = useState(false)

    const form = useForm<USerRegisterType>({
        resolver: zodResolver(userRegisterSchema),
        defaultValues: {
            email: user?.email || '',
            fone: user?.fone || '',
            name: user?.name || '',
            role: user?.role || '',
            password: user?.password || password
        }
    })

    const getPassword = async () => {
        const time = JSON.stringify(Date.now()).substring(10, 12)
        const name = form.getValues('name').split(' ')[0]
        const password = `${currentStore?.name.split(' ')[0]}-${name}${time}`
        setPassword(password)
        form.setValue('password', password)
    }

    const handleSave = async (data: USerRegisterType) => {
        const res = await createUser({
            storeId: currentStore?.id || '',
            ...data
        })

        if (res) {
            form.setValue('role', '')
            form.setValue('fone', '')
            form.setValue('name', '')
            form.setValue('email', '')
            form.setValue('password', '')

            setIsOk(true)
        }

        form.setValue('email', '')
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

    return (
        <>
            <Button onClick={() => setOpen(true)} size="sm">
                {user ? 'Editar' : 'Criar'}
            </Button>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.25 }}
                        className="bg-white dark:bg-slate-800 rounded-md p-6 shadow-lg w-full mx-auto"
                    >
                        <DialogHeader className='w-full'>
                            <DialogTitle>{isOk ? 'Usuário Registrado ✅' : user ? 'Editar Usuário' : 'Registrar Usuário'}</DialogTitle>
                        </DialogHeader>

                        {isOk
                            ?
                            <div className='space-y-3 m-4'>
                                <p className='text-sm'><strong className='font-medium'>{currentParceiro?.name}</strong> </p>
                                <p className='text-sm'><strong className='font-medium'>Email:</strong> {currentParceiro?.email}</p>
                                <p className='text-sm'><strong className='font-medium'>Password:</strong> {password}</p>

                                <p className='text-sm text-muted-foreground'>Salva estes dados para poder entrar na conta.📝</p>
                                <Button
                                    className="w-full flex"
                                    onClick={(e) => {
                                        e.preventDefault()
                                        setPassword('')
                                        setIsOk(false)
                                    }}
                                    disabled={loading}>
                                    Continuar
                                    <ArrowBigRightDash />
                                </Button>
                            </div>
                            :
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
                                                        placeholder="Nome"
                                                    />
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        <FormField
                                            name="fone"
                                            control={form.control}
                                            render={({ field }) => (
                                                <FormItem>
                                                    <InputWithIcon
                                                        {...field}

                                                        icon={Phone}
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

                                                        icon={Mail}
                                                        not_edit
                                                        placeholder="Email"
                                                    />
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        <FormField
                                            name="password"
                                            control={form.control}
                                            render={({ field }) => (

                                                <FormItem className=''>
                                                    <div className="flex items-center">
                                                        <InputWithIcon
                                                            {...field}
                                                            icon={Lock}
                                                            value={password}
                                                            not_edit
                                                            placeholder="Palavra Passe"
                                                            readOnly
                                                        />

                                                        <Button variant={'secondary'}
                                                            onClick={(e) => {
                                                                e.preventDefault()
                                                                getPassword()
                                                            }}
                                                        ><span className='not-sm:sr-only'>Gerar password</span> <LockKeyholeOpen /> </Button>
                                                    </div>
                                                    <FormDescription>Palavra Passe sugerida, podes alterar mais tarde.</FormDescription>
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
                                                        options={[{ label: 'Parceiro', value: 'STORE_STAFF' }, { label: 'Entregador', value: 'DELIVERY' }]}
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
                                                disabled={loading}
                                            >
                                                Desativar ❌
                                            </Button>
                                        )}

                                        <Button
                                            // onClick={handleSave}
                                            disabled={loading}>
                                            Salvar ✅
                                        </Button>
                                    </DialogFooter>
                                </form>
                            </Form>
                        }
                    </motion.div>
                </DialogContent>
            </Dialog>
        </>
    )
}