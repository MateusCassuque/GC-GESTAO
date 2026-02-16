'use client'

import { useState, useMemo, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { Users2 } from 'lucide-react'
import { SelectWithIcon } from '@/components/lib'
import { UserActions } from './userActions'
import { UserRole } from '@prisma/client'
import { useStore, useUsers, useUserStore } from '@/store'
import { LogoLoading } from '@/components/layout'



const listVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
}

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 20 },
}

export default function UsersPage() {
    const { users, fetchUsers, loading } = useUsers()
    const { currentStore } = useStore()
    const { currentUser } = useUserStore()

    const [search, setSearch] = useState('')
    const [roleFilter, setRoleFilter] = useState<UserRole | ''>('')

    const filteredUsers = useMemo(() => {
        return users?.filter((u) => {
            const matchSearch =
                u.name.toLowerCase().includes(search.toLowerCase()) ||
                u.email.toLowerCase().includes(search.toLowerCase())
            const matchRole = roleFilter ? u.role === roleFilter : true
            return matchSearch && matchRole
        })
    }, [users, search, roleFilter])

    useEffect(() => {
        if (currentStore?.id) {
            fetchUsers(currentStore.id)
        }
    }, [fetchUsers, currentStore?.id, currentUser])

    if (loading) return <LogoLoading />
    return (
        <div className="p-4 md:p-6 space-y-6 max-w-6xl mx-auto mb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                <h1 className="text-xl md:text-2xl font-bold">Usuários da Loja (Demo)</h1>
                <UserActions />
            </div>

            {/* Filtros e pesquisa */}
            <div className="flex flex-col md:flex-row md:items-center gap-4">
                <Input
                    placeholder="Buscar por nome ou email"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="flex-1"
                />
                <SelectWithIcon
                    icon={Users2}
                    onChange={(val) => setRoleFilter(val as UserRole | '')}
                    value={roleFilter}
                    options={[{ label: 'Admin', value: 'STORE_OWNER' }, { label: 'Parceiro', value: 'STORE_STAFF' }, { label: 'Entregador', value: 'DELIVERY' }]}
                    placeholder='Filtrar por'
                    not_edit
                />
            </div>

            {/* Lista de usuários com animação Stagger */}
            <motion.div
                variants={listVariants}
                initial="hidden"
                animate="visible"
                className="space-y-3"
            >
                <AnimatePresence>
                    {filteredUsers?.map((user) => (
                        <motion.div
                            key={user.id}
                            variants={itemVariants}
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.3 }}
                            className="flex flex-col md:flex-row md:items-center justify-between gap-2 p-4 bg-white dark:bg-slate-800 rounded-md shadow"
                        >
                            <div className="flex flex-col sm:flex-row sm:gap-4 flex-1">
                                <p className="font-medium">{user.name}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                            </div>
                            <div className="flex items-center gap-4 mt-2 md:mt-0">
                                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
                                    {user.role == 'STORE_OWNER' ? 'GERENTE' : user.role == 'STORE_STAFF' ? 'PARCEIRO' : user.role == 'DELIVERY' ? 'ENTREGADOR' : 'ADMIN'}
                                </span>
                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${user.status =='ACTIVO' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                                    'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                    }`}>
                                    {user.status}
                                </span>
                                <UserActions user={{
                                    ...user,
                                }} />
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>
        </div>
    )
}