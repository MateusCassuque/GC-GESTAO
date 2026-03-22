import { prisma } from '@/lib/prisma'
import { RESERVED_SLUGS } from '@/lib/reserved-slugs'
import { generateSlug } from '@/lib/slug'

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url)
    const slugPlaen = searchParams.get('slug')

    const slug = await generateSlug(slugPlaen || '')

    if (!slug) {
        return Response.json({ available: false, slug })
    }

    if (RESERVED_SLUGS.includes(slug)) {
        return Response.json({ available: false, slug })
    }

    const exists = await prisma.store.findFirst({
        where: { slug }
    })

    return Response.json({
        available: !exists,
        slug
    })
}