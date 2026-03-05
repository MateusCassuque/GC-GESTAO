'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { Eye, FilePen, FileText, Loader2, LockKeyhole, MoreHorizontal, MoreVertical, Search, Truck, UserPen, UserPlus, UserRoundX } from 'lucide-react'
import { useStore, useUsers, useUserStore } from '@/store'
import { LogoLoading } from '@/components/layout'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { toast } from 'sonner'
import { useParams } from 'next/navigation'
import { StatCard } from '@/components/admin/stat-card'
import { UserOrderCard } from '../components/userOrderCard'
import { OrderModal } from '../../orders/components/OrderModal/OrderModal'
import { useOrderModal } from '@/store/orderModalStore'
import { OrderWithRelations } from '@/types'
import { DeliveryPage } from './deliveryPage'



const listVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
}

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 20 },
}

export default function DeliveryShowPage() {
    const { currentParceiro, loading, fetchUserById } = useUsers()
    const { parceiroId } = useParams()
    const { currentUser } = useUserStore()


    useEffect(() => {
        parceiroId ? fetchUserById(parceiroId.toString()) : currentUser?.id ? fetchUserById(currentUser.id) : null
    }, [fetchUserById, parceiroId, currentUser, currentParceiro?.id])


    if (loading) return <LogoLoading />

    if (currentParceiro) return (
        <DeliveryPage deliveryMen={currentParceiro} />
    )

    return (<>
        <p>Useuário não encontrado</p>
    </>)
}