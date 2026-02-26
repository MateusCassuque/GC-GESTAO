import { prisma } from '@/lib/prisma'
// import { pusher } from '@/lib/pusher'
import { DeliveryStatus } from '@prisma/client'

// export async function updateDeliveryStatus(deliveryId: string, status: DeliveryStatus) {
//     const delivery = await prisma.delivery.update({
//         where: { id: deliveryId },
//         data: { status }
//     })

//     // Trigger Pusher
//     // await pusher.trigger(`store-${delivery.orderId}`, 'delivery-update', {
//     //     deliveryId: delivery.id,
//     //     status: delivery.status,
//     //     deliveryManId: delivery.deliveryManId
//     // })

//     return delivery
// }

export async function getDeliverys(storeId: string, status?: DeliveryStatus) {
    try {
        const delivery = await prisma.delivery.findMany({
            where: { storeid: storeId, ...(status && { status }) },
            include: { deliveryMan: true, orders: true }
        })

        console.log(delivery)
        return { data: delivery, success: true }
    } catch (error) {
        return { error: 'Erro ao buscar Entregadores', success: false }
    }
}

