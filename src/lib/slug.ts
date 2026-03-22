import slugify from 'slugify'
import { prisma } from '@/lib/prisma'
import { RESERVED_SLUGS } from './reserved-slugs'

export async function generateSlug(name: string) {
    let baseSlug = slugify(name, {
        lower: true,
        strict: true
    })

    if (RESERVED_SLUGS.includes(baseSlug)) {
        baseSlug = `${baseSlug}-store`
    }

    let slug = baseSlug
    let count = 1

    while (true) {
        const exists = await prisma.store.findFirst({
            where: { slug }
        })

        if (!exists) break

        slug = `${baseSlug}-${count++}`
    }

    return slug
}