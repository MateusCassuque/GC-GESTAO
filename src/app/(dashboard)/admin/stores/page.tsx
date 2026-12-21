"use client"

import { useStore, useUserStore } from "@/store"
import { useEffect, useState } from "react"
import { DashboardSkeleton } from "../../(stores)/components/DashboardSkeleton"
import { AnimatedWrapper } from "../../finances/components/AnimatedWrapper"

import { motion, AnimatePresence } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { Eye, FilePen, FileText, Loader2, LockKeyhole, MoreHorizontal, MoreVertical, Search, Store, UserPen, UserPlus, UserRoundX } from 'lucide-react'
import { LogoLoading } from '@/components/layout'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Separator } from '@/components/ui/separator'
import { toast } from 'sonner'
import Link from 'next/link'
import PropertyImagesStep from '@/components/shared/propertyImagesStep'
import { formatDate } from "@/lib/utils"
import { DownloadList } from "@/components/shared/download"
import { handleExport } from "@/hooks/export"
import { PageHeader } from "@/components/layout/PageHeader"
import { Toolbar } from "@/components/layout/Toolbar"


const listVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
}

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 20 },
}


export default function StorePage() {
    const { currentUser } = useUserStore()
    const { stores, saving, loading, fetchStores, activeStore, desativeStore } = useStore()

    useEffect(() => {
        fetchStores()
    }, [currentUser])

    const [search, setSearch] = useState('')

    const filteredStore = stores.length ? stores?.filter((u) => u.name.toLowerCase().includes(search.toLowerCase())) : []


    return (
        <div className="mx-auto max-w-7xl space-y-5">
            <PageHeader
                icon={Store}
                title="Lojas"
                description="Todas as lojas registadas na plataforma"
                actions={
                    <DownloadList
                        onCSV={() => { handleExport('csv', 'store', filteredStore) }}
                        onEXCEL={() => { handleExport('excel', 'store', filteredStore) }}
                        onPDF={() => { handleExport('pdf', 'store', filteredStore) }}
                    />
                }
            />

            {/* Pesquisa */}
            <Toolbar>
                <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl bg-muted/50 px-3 py-2">
                    <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <Input
                        placeholder="Buscar por nome ou email"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="h-auto border-0 bg-transparent p-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                </div>
            </Toolbar>

                {loading ? (
                    <DashboardSkeleton />
                ) : (
                    <motion.div
                        variants={listVariants}
                        initial="hidden"
                        animate="visible"
                        className="space-y-3"
                    >
                        <AnimatePresence>
                            {filteredStore.length <= 0 ?
                                <div className="flex items-center justify-center my-20">
                                    <p className="text-muted-foreground">Não tem disponível ainda. Cria novo.</p>
                                </div> : filteredStore?.map((store, index) => (
                                    <motion.div
                                        key={index}
                                        variants={itemVariants}
                                        whileHover={{ scale: 1.02 }}
                                        transition={{ duration: 0.3 }}
                                        className={`flex min-w-0 flex-col rounded-2xl border bg-card p-4 shadow-sm transition-all duration-300 hover:shadow-md md:flex-row md:items-center md:justify-between md:gap-4 ${store.isActive ? '' : 'border-destructive/40'}`}
                                    >
                                        <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 flex-1">
                                            <p className="min-w-0 break-words font-medium">{store.name}</p>
                                            <p className="min-w-0 break-all text-sm text-muted-foreground">{store.email}</p>
                                            <p className="text-xs text-muted-foreground">
                                                válido até {formatDate(store.subscriptions?.currentPeriodEnd || '', true)}
                                            </p>
                                        </div>
                                        <div className="mt-3 flex flex-wrap items-center gap-2 md:mt-0 md:shrink-0">
                                            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                                                {store.telefone}
                                            </span>

                                            <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${store.isActive ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' :
                                                'bg-red-500/10 text-red-600 dark:text-red-400'
                                                }`}>
                                                {store.isActive ? 'Activo' : 'Suspenso'}
                                            </span>

                                            <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                                                {store.subscriptions?.plan?.name}
                                            </span>

                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <MoreVertical className="h-4 w-4" />
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent className="w-fit">
                                                    <DropdownMenuItem asChild>
                                                        <Link href={`/admin/stores/${store.slug}`}>
                                                            <Eye /> Detalhes
                                                        </Link>
                                                    </DropdownMenuItem>

                                                    <Separator />

                                                    <DropdownMenuItem
                                                        disabled={saving}
                                                        onClick={async (e) => {
                                                            e.stopPropagation()
                                                            e.preventDefault()
                                                            store.isActive ? await desativeStore(store.id) : await activeStore(store.id)
                                                        }}
                                                        className={`${store.isActive ? 'text-red-500' : 'text-green-500'}`}>
                                                        {saving ? <Loader2 className='animate-spin' /> : <UserRoundX className='text-current' />}
                                                        {store.isActive ? 'Suspender' : 'Activar'}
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
                )}
            </div>
    )
}