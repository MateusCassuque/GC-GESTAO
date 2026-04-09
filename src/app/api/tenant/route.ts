import { getTenant } from '@/lib/getHost'
import { NextRequest, NextResponse } from 'next/server'


export async function GET(req: NextRequest) {
    const tenant= await getTenant()
    return NextResponse.json(tenant)
}