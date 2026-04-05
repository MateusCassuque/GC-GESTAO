'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { Eye, Loader2, LockKeyhole, MoreVertical, Search, UserPen, UserPlus, UserRoundX } from 'lucide-react'
import { UserActions } from './userActions'
import { useStore, useUsers, useUserStore } from '@/store'
import { LogoLoading } from '@/components/layout'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import Link from 'next/link'
import { DownloadList } from '@/components/shared/download'
import { handleExport } from '@/hooks/export'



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
    const { users, loading, saving, deleteUser, ActiveUser, OpenModal, fetchUsers, fetchUsersAdmin } = useUsers()
    const { currentStore } = useStore()
    const { currentUser } = useUserStore()
    const [role, setRole] = useState("DELIVERY")

    const [search, setSearch] = useState('')

    const filteredUsers = users?.filter((u) => u.role === role &&
        (u.name.toLowerCase().includes(search.toLowerCase()) ||
            u.email.toLowerCase().includes(search.toLowerCase()))
    )

    useEffect(() => {
        if (currentUser?.role === 'ADMIN') {
            fetchUsersAdmin()
            return
        } else if (currentStore?.id) {
            fetchUsers(currentStore.id)
            return

        }
    }, [fetchUsers, currentStore?.id, currentUser])

    if (loading) return <LogoLoading />


    return (
        <div className="p-4 md:p-6 space-y-6 max-w-6xl mx-auto mb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                <h1 className="text-xl md:text-2xl font-bold">🤵Team da Loja</h1>
            </div>

            {/* Filtros e pesquisa */}
            <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex w-full gap-2 items-center">
                    <Search />
                    <Input
                        placeholder="Buscar por nome ou email"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="flex-1"
                    />
                </div>

                <div className="flex gap-4 items-center">
                    <Button onClick={(e) => {
                        e.stopPropagation()
                        e.preventDefault()
                        OpenModal('create')
                    }} size="sm">
                        Novo <UserPlus />
                    </Button>

                    <div className="flex w-full gap-2 justify-end items-center">
                        <DownloadList
                            onCSV={() => { handleExport('csv', 'peaple', filteredUsers) }}
                            onEXCEL={() => { handleExport('excel', 'peaple', filteredUsers) }}
                            onPDF={() => { handleExport('pdf', 'peaple', filteredUsers) }}
                        />
                    </div>
                </div>
            </div>

            <Tabs defaultValue={role} onValueChange={setRole}>
                <TabsList className='w-full grid grid-cols-3 sm:grid-cols-6'>
                    <TabsTrigger value='STORE_OWNER'>GERENTE</TabsTrigger>
                    <TabsTrigger value='DELIVERY'>ENTREGADOR</TabsTrigger>
                    <TabsTrigger value='STORE_STAFF'>PARCEIRO</TabsTrigger>
                    <TabsTrigger value='CUSTOMER' className='not-sm:hidden'>CLIENTE</TabsTrigger>
                    <TabsTrigger value='STORE_STOCK' className='not-sm:hidden'>STOCKER</TabsTrigger>
                    <TabsTrigger value='STORE_SALES' className='not-sm:hidden'>VENDEDOR</TabsTrigger>
                </TabsList>

                <TabsList key={'t2'} className='w-full grid grid-cols-3 sm:grid-cols-5 sm:hidden'>
                    <TabsTrigger value='CUSTOMER' className=''>CLIENTE</TabsTrigger>
                    <TabsTrigger value='STORE_STOCK'>STOCKER</TabsTrigger>
                    <TabsTrigger value='STORE_SALES'>VENDEDOR</TabsTrigger>
                </TabsList>

                <TabsContent value={role}>
                    {/* Lista de usuários com animação Stagger */}
                    <motion.div
                        variants={listVariants}
                        initial="hidden"
                        animate="visible"
                        className="space-y-3 mt-10"
                    >
                        <AnimatePresence>
                            {filteredUsers.length <= 0 ?
                                <div className="flex items-center justify-center my-20">
                                    <p className="text-muted-foreground">Não tem disponível ainda. Cria novo.</p>
                                </div> : filteredUsers?.map((user) => (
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
                                            <div className="space-x-4">
                                                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
                                                    {user.role == 'STORE_OWNER' ? 'GERENTE' : user.role == 'STORE_STAFF' ? 'PARCEIRO' : user.role == 'DELIVERY' ? 'ENTREGADOR' : 'ADMIN'}
                                                </span>
                                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${user.status == 'ACTIVO' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                                                    'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                                    }`}>
                                                    {user.status}
                                                </span>
                                            </div>

                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                                        <MoreVertical className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent>
                                                    <DropdownMenuItem asChild>
                                                        <Link href={`/parceiros/${user.id}`}>
                                                            <Eye /> Detalhes
                                                        </Link>
                                                    </DropdownMenuItem>

                                                    <Separator />
                                                    <DropdownMenuItem onClick={(e) => {
                                                        e.stopPropagation()
                                                        // e.preventDefault()
                                                        OpenModal('Edit', user)
                                                    }}>
                                                        <UserPen /> Editar
                                                    </DropdownMenuItem>

                                                    <DropdownMenuItem onClick={(e) => {
                                                        e.stopPropagation()
                                                        // e.preventDefault()
                                                        OpenModal('password', user)
                                                    }} className='text-primary'>
                                                        <LockKeyhole className='text-current' /> {user.password ? 'Alterar Senha' : 'Definir Senha'}
                                                    </DropdownMenuItem>

                                                    <DropdownMenuItem
                                                        disabled={saving}
                                                        onClick={async (e) => {
                                                            e.stopPropagation()
                                                            e.preventDefault()
                                                            user.status === 'ACTIVO' ? await deleteUser(user.id) : await ActiveUser(user.id)
                                                        }}
                                                        className={`${user.status === 'ACTIVO' ? 'text-red-500' : 'text-green-500'}`}>
                                                        {saving ? <Loader2 className='animate-spin' /> : <UserRoundX className='text-current' />}
                                                        {user.status === 'ACTIVO' ? 'Bloquear' : 'Activar'}
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>


                                            {/* <div className="gap-6 flex">

                                                <button className='flex gap-2 text-sm border-red-500 border p-1 rounded-lg text-red-500 items-center justify-center cursor-pointer font-medium'>Desativar <UserRoundX className='w-5 h-5' /></button>
                                            </div> */}
                                        </div>
                                    </motion.div>
                                ))}
                        </AnimatePresence>
                    </motion.div>
                </TabsContent>
            </Tabs>
            <UserActions />
        </div>
    )
}