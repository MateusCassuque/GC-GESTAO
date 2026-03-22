import { fixSlug } from '@/db'

export async function GET(req: Request) {
    const slugs = await fixSlug()
    return Response.json({ slugs })
}