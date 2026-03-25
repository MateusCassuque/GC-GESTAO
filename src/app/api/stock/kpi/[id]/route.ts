import {  getStockManKPI } from "@/db/kpi/stock-kpi.actions"
import { NextResponse } from "next/server"



export async function GET(req: Request, context: any) {
    try {
        const { id } = await context.params as { id: string }

        const stores = await getStockManKPI(id)
        return NextResponse.json(stores)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}