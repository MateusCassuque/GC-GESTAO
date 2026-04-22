import { fixNotifications } from "@/db"
import { NextResponse } from "next/server"

export async function GET(req: Request) {
    try {
        const notifications = await fixNotifications()
        return NextResponse.json(notifications)
    } catch (err: any) {
        return NextResponse.json({ success: false, error: 'Erro ao buscar os dados.' })
    }
}