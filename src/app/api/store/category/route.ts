import { GetProductCategorys } from "@/db"
import { NextResponse } from "next/server"


export async function GET(req: Request) {
    try {
        const stores = await GetProductCategorys()
        return NextResponse.json(stores)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}