'use client'

import { useEffect, } from 'react'
import { useUsers, useUserStore } from '@/store'
import { LogoLoading } from '@/components/layout'
import { useParams, useRouter } from 'next/navigation'
import { DeliveryPage } from './deliveryPage'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'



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
    const { back } = useRouter()


    useEffect(() => {
        parceiroId ? fetchUserById(parceiroId.toString()) : currentUser?.id ? fetchUserById(currentUser.id) : null
    }, [fetchUserById, parceiroId, currentUser, currentParceiro?.id])


    if (loading) return <LogoLoading />

    if (currentParceiro) return (
        <DeliveryPage deliveryMen={currentParceiro} />
    )

    return (<div className='h-screen w-full flex flex-col items-center justify-center'>
        <p className='text-muted-foreground'>Useuário não encontrado</p>
        <Button 
        className=''
        variant={'outline'}
        onClick={(e) => {
            e.stopPropagation()
            e.preventDefault()
            back()
        }}>
            <ArrowLeft />
            voltar
        </Button>
    </div>)
}