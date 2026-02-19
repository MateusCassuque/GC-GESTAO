import { prisma } from '@/lib/prisma'
// import { pusher } from '@/lib/pusher'
import { DeliveryStatus } from '@prisma/client'

export async function updateDeliveryStatus(deliveryId: string, status: DeliveryStatus) {
    const delivery = await prisma.delivery.update({
        where: { id: deliveryId },
        data: { status }
    })

    // Trigger Pusher
    // await pusher.trigger(`store-${delivery.orderId}`, 'delivery-update', {
    //     deliveryId: delivery.id,
    //     status: delivery.status,
    //     deliveryManId: delivery.deliveryManId
    // })

    return delivery
}