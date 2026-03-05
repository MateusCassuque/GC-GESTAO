
import { NextResponse } from 'next/server'
import {  createNotification, getNotifications } from '@/db'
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
        // const limitGet = searchParams.get('limit') 

        // const limitConverted = Number.parseInt(limitGet || '0')

        // const limit = Number.isNaN(limitConverted) ? undefined : limitConverted
        const storeNData = (role === 'STORE_OWNER' || role === 'ADMIN')? (await getNotifications(null, storeId)).data:[]
        const sytemNData = (await getNotifications(null, null)).data
        const userNData = (await getNotifications(userId, null)).data

        const storeN = storeNData?.length ? storeNData :[]
        const systemN = sytemNData?.length ? sytemNData : []
        const userN = userNData?.length ? userNData : []

        const notifications = storeN.concat(systemN, userN)
        
        return NextResponse.json({ success: true, data: notifications })
    } catch (err: any) {
        return NextResponse.json({ success:false, error:'Erro ao buscar os dados.' })
    }
}

// export async function PATCH(req:Request) {
    
// }