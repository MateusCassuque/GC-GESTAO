// app/api/onesignal/register/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { userId, playerId } = body
    if (!userId || !playerId) return NextResponse.json({ error: 'missing' }, { status: 400 })

    await prisma.oneSignalSubscription.upsert({
      where: { playerId },
      update: { userId },
      create: { userId, playerId },
    })

    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: 'server error' }, { status: 500 })
  }
}