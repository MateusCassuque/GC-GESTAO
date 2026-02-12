'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
// import { UserActions } from './UserActions'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Users2 } from 'lucide-react'
import { SelectWithIcon } from '@/components/lib'
import { UserActions } from './userActions'

type UserRole = 'STORE_OWNER' | 'STORE_STAFF' | 'DELIVERY'

interface User {
    id: string
    name: string
    email: string
    role: UserRole
    active: boolean
}

// Dados falsos para demo
const fakeUsers: User[] = [
    { id: '1', name: 'Mateus Cassuque', email: 'mateus@email.com', role: 'STORE_OWNER', active: true },
    { id: '2', name: 'Ana Silva', email: 'ana@email.com', role: 'STORE_STAFF', active: true },
    { id: '3', name: 'João Pereira', email: 'joao@email.com', role: 'DELIVERY', active: false },
    { id: '4', name: 'Carla Mendes', email: 'carla@email.com', role: 'STORE_STAFF', active: true },
    { id: '5', name: 'Pedro Gomes', email: 'pedro@email.com', role: 'DELIVERY', active: true },
    { id: '6', name: 'Lucas Andrade', email: 'lucas@email.com', role: 'STORE_OWNER', active: false },
]

const listVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
}

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 20 },
}

export default function UsersDemoPage() {
    const [users, setUsers] = useState<User[]>(fakeUsers)
    const [search, setSearch] = useState('')
    const [roleFilter, setRoleFilter] = useState<UserRole | ''>('')

    const filteredUsers = useMemo(() => {
        return users.filter((u) => {
            const matchSearch =
                u.name.toLowerCase().includes(search.toLowerCase()) ||
                u.email.toLowerCase().includes(search.toLowerCase())
            const matchRole = roleFilter ? u.role === roleFilter : true
            return matchSearch && matchRole
        })
    }, [users, search, roleFilter])

    const refreshDemo = () => {
        setUsers([...fakeUsers])
    }

    return (
        <div className="p-4 md:p-6 space-y-6 max-w-6xl mx-auto mb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                <h1 className="text-xl md:text-2xl font-bold">Usuários da Loja (Demo)</h1>
                <UserActions onSuccess={refreshDemo} />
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
                    {filteredUsers.map((user) => (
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
                                    {user.role}
                                </span>
                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${user.active ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                                    'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                    }`}>
                                    {user.active ? 'Ativo' : 'Desativado'}
                                </span>
                                <UserActions user={{
                                    ...user,
                                    emailVerified: new Date, image: '', status: 'ACTIVO', createdAt: new Date, updatedAt:new Date
                                }} onSuccess={refreshDemo} />
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>
        </div>
    )
}