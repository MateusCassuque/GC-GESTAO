
import { NextResponse } from 'next/server'
import { createNotification, getUSerNotifications } from '@/db'


export async function POST(req: Request,) {
    const { title, message, link, userId, storeId } = await req.json()

    const notification = await createNotification({ title, message, link, userId, storeId })

    if (notification instanceof Error) {
        return NextResponse.json({ error: { message: 'Erro ao registar loja', status: 400 } })
    }
    return NextResponse.json(notification)
}

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url)
        const userId = searchParams.get('userId') as string

        const notifications = await getUSerNotifications(userId)

        return NextResponse.json(notifications)
    } catch (err: any) {
        return NextResponse.json({ success: false, error: 'Erro ao buscar os dados.' })
    }
}