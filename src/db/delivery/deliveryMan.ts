'use server'

import { prisma } from "@/lib/prisma"
import { UserStatus } from "@prisma/client"




export async function getDeliveryMans(storeId: string, name?: string) {
    try {
        // const delivery = await prisma.user.findMany({
        //     where: { id: storeId, role:'DELIVERY', ...(status && { status }) },
        //     include:{
        //         deliveryMan:true
        //     }
        // })

        const delivery = await prisma.deliveryMan.findMany({
            where: { user: { storeId } }, include: { user: true }
        })

        return { data: delivery, success: true }
    } catch (error) {
        return { error: 'Erro ao buscar Entregadores', success: false }
    }
}