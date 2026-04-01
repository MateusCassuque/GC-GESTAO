import { GetPaymentsAdmin } from "@/db"
import { NextResponse } from "next/server"


export async function GET(req: Request) {
    try {
        const payments = await GetPaymentsAdmin()
        return NextResponse.json(payments)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}
