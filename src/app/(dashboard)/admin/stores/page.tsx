"use client"

import { ArrowDown, ChartArea, GitBranchIcon, } from "lucide-react"
import { useStore, useUserStore } from "@/store"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { DashboardSkeleton } from "../../(stores)/components/DashboardSkeleton"
import { AnimatedWrapper } from "../../finances/components/AnimatedWrapper"

import { motion, AnimatePresence } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { Eye, FilePen, FileText, Loader2, LockKeyhole, MoreHorizontal, MoreVertical, Search, UserPen, UserPlus, UserRoundX } from 'lucide-react'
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
import { InputWithIcon } from "@/components/lib"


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
        <>
            <div className="flex w-full gap-2 mx-4 sm:justify-center items-center">
                <div className="sm:w-[72%] ">
                    <InputWithIcon
                        icon={Search}
                        placeholder="Buscar por nome ou email"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full"
                        not_edit
                    />
                </div>

                <DownloadList
                    onCSV={() => { handleExport('csv', 'store', filteredStore) }}
                    onEXCEL={() => { handleExport('excel', 'store', filteredStore) }}
                    onPDF={() => { handleExport('pdf', 'store', filteredStore) }}
                />
            </div>

            <div className="p-4 md:p-6 space-y-6 max-w-6xl mx-auto mb-20">
                {/* Filtros e pesquisa */}


                <div className="flex flex-col items-end sm:flex-row sm:justify-between gap-4">
                    {/* <div className="flex flex-wrap gap-2">
                    <Button
                        size={'sm'}
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            // setPage('Relatórios')
                        }} >Relatórios <ChartArea />
                    </Button>

                    <Button
                        size={'sm'}
                        variant={'outline'}
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            // setPage('Pagamentos')
                        }} >Pagamentos <ArrowDown />
                    </Button>

                    <Button
                        size={'sm'}
                        variant={'outline'}
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            // setPage('contas')
                        }} >Contas <GitBranchIcon />
                    </Button>
                </div> */}
                </div>

                {loading ? (
                    <DashboardSkeleton />
                ) : (
                    <motion.div
                        variants={listVariants}
                        initial="hidden"
                        animate="visible"
                        className="space-y-5 mt-10 not-sm:mb-20"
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
                                        className={`flex flex-col md:flex-row md:items-center justify-between gap-2 p-4 bg-white dark:bg-slate-800 rounded-md shadow ${store.isActive ? ' shadow-green-800' :
                                            'text-red-800 shadow-red-900'}`}
                                    >
                                        <div className="flex flex-col sm:flex-row sm:gap-4 flex-1">
                                            <p className="font-medium">{store.name}</p>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">{store.email}</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                                válido até {formatDate(store.subscriptions?.currentPeriodEnd || '', true)}
                                            </p>
                                        </div>
                                        <div className="flex flex-wrap items-center gap-4 mt-2 md:mt-0">
                                            <div className="space-x-4">
                                                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
                                                    {store.telefone}
                                                </span>

                                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${store.isActive ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                                                    'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                                    }`}>
                                                    {store.isActive ? 'Activo' : 'Suspenso'}
                                                </span>

                                                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
                                                    {store.subscriptions?.plan?.name}
                                                </span>
                                            </div>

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
        </>
    )
}