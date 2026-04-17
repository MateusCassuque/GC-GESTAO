
import { NextResponse } from 'next/server'
import {  createNotification, getAdminNotifications, getNotifications, getUSerNotifications } from '@/db'
import { UserRole } from '@prisma/client'


export async function POST(req: Request,) {
    const { title, message, link, userId, storeId } = await req.json()

    const notification = await createNotification({title, message, link, userId, storeId})

    if (notification instanceof Error) {
        return NextResponse.json({ error: { message: 'Erro ao registar loja', status: 400 } })
    }
    return NextResponse.json(notification)
}

export async function GET(req: Request) {
    try {

        const { searchParams } = new URL(req.url)
        const storeId = searchParams.get('storeId') as string
        const userId = searchParams.get('userId') as string
        const role = searchParams.get('role') as UserRole
        
        const admin = role === 'ADMIN'
        const store = role === 'STORE_OWNER' || 'STORE_SALES'
        
        const storeNData =store? await getNotifications(storeId):[]
        const AdminNData =admin? await getAdminNotifications():[]
        const userNData = (!store && !admin) ? await getUSerNotifications(userId) : []

        const notifications = store ? storeNData : admin ? AdminNData : userNData
        
        return NextResponse.json(notifications)
    } catch (err: any) {
        return NextResponse.json({ success:false, error:'Erro ao buscar os dados.' })
    }
}

// export async function PATCH(req:Request) {
    
// }