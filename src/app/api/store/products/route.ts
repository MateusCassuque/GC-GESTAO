
import { NextResponse } from 'next/server'
import { searchProducts } from '@/db'



export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url)

        const query = searchParams.get('query') as string
        const minPrice = searchParams.get('minPrice') as string
        const maxPrice = searchParams.get('maxPrice') as string
        const category = searchParams.get('category') as string
        const sort = searchParams.get('sort') as string

        const categoryClean = category === ' ' ? undefined : category
        const sortClean = sort === ' ' ? undefined : sort

        const products = await searchProducts({
            query,
            minPrice: parseInt(minPrice),
            maxPrice: parseInt(maxPrice),
            category: categoryClean,
            sort: sortClean,
        })
        return NextResponse.json(products)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}