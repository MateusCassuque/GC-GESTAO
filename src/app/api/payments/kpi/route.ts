import { PaymentKPI } from "@/db"
import { NextResponse } from "next/server"


export async function GET(req: Request) {
    try {
        const payments = await PaymentKPI()
        return NextResponse.json(payments)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' + err } })
    }
}
