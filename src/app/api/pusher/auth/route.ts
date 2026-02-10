import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'
import { verifyJwt } from '@/lib/jwt'
import Pusher from 'pusher'
import { prisma } from '@/lib/prisma'
const pusher = new Pusher({
  appId: process.env.PUSHER_APP_ID!,
  key: process.env.PUSHER_KEY!,
  secret: process.env.PUSHER_SECRET!,
  cluster: process.env.PUSHER_CLUSTER!,
  useTLS: true,
})

export async function POST(req: NextRequest) {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('next-auth.session-token')?.value
    console.log(token)
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const decoded = verifyJwt(token)

    if (!decoded?.id) return NextResponse.json({ error: 'Invalid token' }, { status: 401 })

    const body = await req.json()
    const { socket_id, channel_name } = body

    const user = await prisma.user.findUnique({ where: { id: decoded.id } })

    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 })

    const presenceData = {
      user_id: user.id,
      user_info: {
        name: user.name,
        avatar: user.image,
        email: user.email,
      },
    }

    const authResponse = await pusher.authorizeChannel(socket_id, channel_name, presenceData)

    return NextResponse.json(authResponse)
  } catch (error) {
    console.error('Pusher Auth Error:', error)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
