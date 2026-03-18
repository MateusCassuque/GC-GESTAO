
import { NextResponse } from 'next/server'
import { createImage } from '@/db/user/cloudinary'


export async function POST(req: Request, context: any) {
    const { id } = await context.params as { id: string }

    const { url, fileId, position } = await req.json()

    const img = await createImage(url, fileId, id, position)

    return NextResponse.json(img)
}

// export async function GET(req: Request) {
//     try {
//         // const { storeId } = await req.json()

//         const { searchParams } = new URL(req.url)
//         const storeId = searchParams.get('storeId') as string

//         const stores = await listProducts(storeId)
//         return NextResponse.json(stores)
//     } catch (err: any) {
//         return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
//     }
// }
