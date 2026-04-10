'use client'

import Link from 'next/link'
import { useStore } from '@/store'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Phone, PhoneCall } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LogoLoading } from '@/components/layout'
import ProductGrid from '@/app/(home)/components/store/product-grid'
import DashboardPage from '@/app/(dashboard)/(stores)/dashboard'


export default function StorePageBySlug() {
    const { storeSlug } = useParams()
    const { currentStoreSlug, fetchStore } = useStore()

    if (!storeSlug) return

    useEffect(() => {
        fetchStore(storeSlug.toString())
    }, [storeSlug])

    if (!currentStoreSlug) return <div>
        <p>Loja não encontrada!</p>
    </div>


    return (
        <>
            <DashboardPage storeId={currentStoreSlug.id} />
        </>
    )
}