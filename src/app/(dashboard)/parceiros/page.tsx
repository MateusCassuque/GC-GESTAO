'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { Eye, Loader2, LockKeyhole, MoreVertical, Search, UserPen, UserPlus, UserRoundX, Users } from 'lucide-react'
import { UserActions } from './userActions'
import { useStore, useUsers, useUserStore } from '@/store'
import { LogoLoading } from '@/components/layout'
import { PageHeader } from '@/components/layout/PageHeader'
import { Toolbar } from '@/components/layout/Toolbar'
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
        <div className="mx-auto max-w-7xl space-y-5">
            <PageHeader
                icon={Users}
                title="Equipa da Loja"
                description="Gerencie gerentes, entregadores, parceiros e clientes"
                actions={
                    <>
                        <DownloadList
                            onCSV={() => { handleExport('csv', 'peaple', filteredUsers) }}
                            onEXCEL={() => { handleExport('excel', 'peaple', filteredUsers) }}
                            onPDF={() => { handleExport('pdf', 'peaple', filteredUsers) }}
                        />

                        <Button onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            OpenModal('create')
                        }}>
                            <UserPlus className="mr-2 h-4 w-4" />
                            Novo Membro
                        </Button>
                    </>
                }
            />

            {/* Filtros e pesquisa */}
            <Toolbar>
                <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl bg-muted/50 px-3 py-2">
                    <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <Input
                        placeholder="Buscar por nome ou email..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="h-auto border-0 bg-transparent p-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                </div>
            </Toolbar>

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
                                        className="flex flex-col rounded-2xl border bg-card p-4 shadow-sm transition-shadow hover:shadow-md md:flex-row md:items-center md:justify-between md:gap-4"
                                    >
                                        <div className="flex flex-col sm:flex-row sm:gap-4 flex-1">
                                            <p className="font-medium">{user.name}</p>
                                            <p className="text-sm text-muted-foreground">{user.email}</p>
                                        </div>
                                        <div className="flex items-center gap-4 mt-2 md:mt-0">
                                            <div className="flex gap-2">
                                                <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                                                    {user.role == 'STORE_OWNER' ? 'GERENTE' : user.role == 'STORE_STAFF' ? 'PARCEIRO' : user.role == 'DELIVERY' ? 'ENTREGADOR' : 'ADMIN'}
                                                </span>
                                                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${user.status == 'ACTIVO' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' :
                                                    'bg-red-500/10 text-red-600 dark:text-red-400'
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