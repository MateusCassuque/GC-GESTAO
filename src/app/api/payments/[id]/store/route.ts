import { GetPaymentByStore } from "@/db"
import { NextResponse } from "next/server"



export async function GET(req: Request, context: any) {
    try {
        const { id } = await context.params as { id: string }

        const payments = await GetPaymentByStore(id)
        return NextResponse.json(payments)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao PROCESSAR os dados.' } })
    }
}