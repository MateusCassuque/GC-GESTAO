import { NextApiRequest, NextApiResponse } from 'next'
import * as storeActions from '@/db'
import { NextResponse } from 'next/server'

export async function POST(req: NextApiRequest,) {
    try {
        const store = await storeActions.createStore(req.body)
        console.log(store)
        return NextResponse.json(store)
    } catch (err: any) {
        return NextResponse.json({ error: err.message })
    }
}

export async function GET() {
    try {
        const stores = await storeActions.listStores()
        return NextResponse.json(stores)
    } catch (err: any) {
        return NextResponse.json({ error: err.message })
    }
}