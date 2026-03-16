import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { assignDelivery, completeOrder, getOrderById, markAsCancel, markAsRun } from '@/db'


// GET /api/orders/[id] - Buscar pedido por ID
export async function GET(request: NextRequest, context: any) {
    try {
        const session = await auth()

        if (!session) {
            return NextResponse.json(
                { error: 'Não autorizado' },
                { status: 401 }
            )
        }

        const { id } = await context.params as { id: string }
        const result = await getOrderById(id)

        if (!result.success) {
            return NextResponse.json(
                { error: result.error },
                { status: 404 }
            )
        }

        return NextResponse.json(result)
    } catch (error) {
        console.error('Erro na API GET /orders/[id]:', error)
        return NextResponse.json(
            { error: 'Erro interno do servidor' },
            { status: 500 }
        )
    }
}

// // PUT /api/orders/[id] - Atualizar pedido
// export async function PUT(request: NextRequest, context: any) {
//     try {
//         const session = await auth()

//         if (!session) {
//             return NextResponse.json(
//                 { error: 'Não autorizado' },
//                 { status: 401 }
//             )
//         }

//         const { id } = await context.params as { id: string }
//         const body = await request.json()

//         const result = await updateOrder({
//             id,
//             ...body,
//         })

//         if (!result.success) {
//             return NextResponse.json(
//                 { error: result.error, details: result.details },
//                 { status: 400 }
//             )
//         }

//         return NextResponse.json(result)
//     } catch (error) {
//         console.error('Erro na API PUT /orders/[id]:', error)
//         return NextResponse.json(
//             { error: 'Erro interno do servidor' },
//             { status: 500 }
//         )
//     }
// }

// // DELETE /api/orders/[id] - Deletar pedido
// export async function DELETE(request: NextRequest, context: any) {
//     try {
//         const session = await auth()

//         if (!session) {
//             return NextResponse.json(
//                 { error: 'Não autorizado' },
//                 { status: 401 }
//             )
//         }

//         const { id } = await context.params as { id: string }
//         const result = await deleteOrder(id)

//         if (!result.success) {
//             return NextResponse.json(
//                 { error: result.error },
//                 { status: 400 }
//             )
//         }

//         return NextResponse.json(result)
//     } catch (error) {
//         console.error('Erro na API DELETE /orders/[id]:', error)
//         return NextResponse.json(
//             { error: 'Erro interno do servidor' },
//             { status: 500 }
//         )
//     }
// }

// // PATCH /api/orders/[id]/status - Atualizar status do pedido


export async function PATCH(request: NextRequest, context: any) {
    try {
        const session = await auth()

        if (!session) {
            return NextResponse.json({ error: 'Não autorizado', success: false }, { status: 401 })
        }

        const { id } = await context.params as { id: string }
        const body = await request.json()
        const { deliveryManId, startedAt, storeId, mode } = body

        if (mode === 'create') {
            const res = await assignDelivery(id, deliveryManId, storeId, startedAt)
            return NextResponse.json(res)
        } else if (mode === 'run') {
            const res = await markAsRun(id)
            return NextResponse.json(res)
        } else if (mode === 'stop') {
            const res = await completeOrder(id)
            return NextResponse.json(res)
        } else if (mode === 'cancel') {
            const res = await markAsCancel(id)
            return NextResponse.json(res)
        }

        if (!mode) {
            return NextResponse.json({ error: 'mode não fornecido' })
        }

        // const result = await updateOrderStatus(id, status)

        // if (!result.success) {
        //     return NextResponse.json(
        //         { error: result.error },
        //         { status: 400 }
        //     )
        // }
        return NextResponse.json({ success: false, error: 'no avaleble mode' })

    } catch (error) {
        console.error('Erro na API PATCH /orders/[id]/status:', error)
        return NextResponse.json(
            { error: 'Erro interno do servidor' },
            { status: 500 }
        )
    }
}