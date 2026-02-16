import { listStoreUsers, createStoreUser } from '@/db/user/internalUser'
import { CriptPassword } from '@/lib/criptPass'
import { NextResponse } from 'next/server'


export async function POST(req: Request,) {
    const { name, email, password: passwordNormal, role, storeId, fone } = await req.json()

    const password = CriptPassword(passwordNormal)
    const store = await createStoreUser({ name, email, password, role, storeId, fone })

    if (store instanceof Error) {
        return NextResponse.json({ error: { message: 'Erro ao registar loja', status: 400 } })
    }
    return NextResponse.json(store)
}

// export async function GET(req: Request, context: any) {
//     try {
//         const { storeId } = await context.params as { storeId: string }
//         console.log(context)
//         // const { storeId } = await req.json()
//         const stores = await listStoreUsers(storeId)
//         return NextResponse.json(stores)
//     } catch (err: any) {
//         return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' + JSON.stringify(context) } })
//     }
// }