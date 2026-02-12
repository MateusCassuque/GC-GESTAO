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
import { SelectWithIcon } from '@/components/lib'
import { Users2 } from 'lucide-react'

interface UserActionsProps {
    user?: IUser
    onSuccess: () => void
}

export const UserActions: React.FC<UserActionsProps> = ({ user, onSuccess }) => {
    const [open, setOpen] = useState(false)
    const [name, setName] = useState(user?.name || '')
    const [email, setEmail] = useState(user?.email || '')
    const [role, setRole] = useState<UserRole>(user?.role || 'STORE_STAFF')
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (user) {
            setName(user.name)
            setEmail(user.email)
            setRole(user.role)
        }
    }, [user])

    // const handleSave = async () => {
    //     try {
    //         setLoading(true)
    //         if (user) {
    //             await axios.put(`/api/users/${user.id}`, { name, email, role })
    //         } else {
    //             await axios.post('/api/users', { name, email, role })
    //         }
    //         onSuccess()
    //         setOpen(false)
    //     } catch (err) {
    //         console.error(err)
    //     } finally {
    //         setLoading(false)
    //     }
    // }

    // const handleDeactivate = async () => {
    //     if (!user) return
    //     try {
    //         setLoading(true)
    //         await axios.delete(`/api/users/${user.id}`)
    //         onSuccess()
    //         setOpen(false)
    //     } catch (err) {
    //         console.error(err)
    //     } finally {
    //         setLoading(false)
    //     }
    // }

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
                            <DialogTitle>{user ? 'Editar Usuário' : 'Criar Usuário'}</DialogTitle>
                        </DialogHeader>

                        <div className="space-y-4 mt-4 max-w-md">
                            <Input
                                placeholder="Nome"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                            <Input
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />

                            <SelectWithIcon
                                icon={Users2}
                                onChange={(val) => setRole(val as UserRole)}
                                value={role}
                                options={[{ label: 'Admin', value: 'STORE_OWNER' }, { label: 'Parceiro', value: 'STORE_STAFF' }, { label: 'Entregador', value: 'DELIVERY' }]}
                                placeholder='Filtrar por'
                                not_edit
                            />
                        </div>

                        <DialogFooter className="flex justify-between mt-4">
                            {user && (
                                <Button
                                    variant="destructive"
                                    // onClick={handleDeactivate}
                                    disabled={loading}
                                >
                                    Desativar
                                </Button>
                            )}
                            
                            <Button
                                // onClick={handleSave}
                                disabled={loading}>
                                Salvar
                            </Button>
                        </DialogFooter>
                    </motion.div>
                </DialogContent>
            </Dialog>
        </>
    )
}