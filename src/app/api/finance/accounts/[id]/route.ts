import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { assignDelivery, completeOrder, getOrderById, markAsCancel, markAsRun, updateOrder } from '@/db'
import { FinanceAccountTransfer } from '@/db/finance/account'


// // GET /api/orders/[id] - Buscar pedido por ID
// export async function GET(request: NextRequest, context: any) {
//     try {
//         const session = await auth()

//         if (!session) {
//             return NextResponse.json(
//                 { error: 'Não autorizado' },
//                 { status: 401 }
//             )
//         }

//         const { id } = await context.params as { id: string }
//         const result = await getOrderById(id)

//         if (!result.success) {
//             return NextResponse.json(
//                 { error: result.error },
//                 { status: 404 }
//             )
//         }

//         return NextResponse.json(result)
//     } catch (error) {
//         console.error('Erro na API GET /orders/[id]:', error)
//         return NextResponse.json(
//             { error: 'Erro interno do servidor' },
//             { status: 500 }
//         )
//     }
// }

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
//         const { deliveryId } = body

//         const result = await updateOrder(id, deliveryId, { ...body },)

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
        const { accountIdPara, amount, note } = body

        const res = await FinanceAccountTransfer(amount, note, id, accountIdPara)

        return NextResponse.json(res)
    } catch (error) {
        console.error('Erro na API PATCH /orders/[id]/status:', error)
        return NextResponse.json(
            { error: 'Erro interno do servidor' },
            { status: 500 }
        )
    }
}