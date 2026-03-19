import { createExpense } from "@/db"
import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"


export async function POST(request: Request) {
    try {
        const session = await auth()
        if (!session?.user) {
            return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
        }

        const body = await request.json()
        const { storeId, amount, category, note, accountId } = body

        const order = await createExpense(storeId, amount, category, note, accountId)

        return NextResponse.json(order)
    } catch (error) {
        return NextResponse.json({ error: 'Erro ao criar pedido' }, { status: 500 })
    }
}