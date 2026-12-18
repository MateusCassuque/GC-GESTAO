import type { Metadata } from 'next'
import { getStoreBySlug } from '@/db'
import StorefrontView from './storefront-view'

type StorePageProps = {
    params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: StorePageProps): Promise<Metadata> {
    const { slug } = await params
    const result = await getStoreBySlug(slug)
    const store = result && 'id' in result ? result : null

    if (!store) {
        return {
            title: 'Loja não encontrada',
            description: 'A loja que procura não está disponível na KShop.',
        }
    }

    const description =
        store.description?.trim() ||
        `Visite a loja ${store.name} na KShop e descubra os produtos disponíveis.`

    return {
        title: store.name,
        description,
        openGraph: {
            type: 'website',
            locale: 'pt_AO',
            siteName: 'KShop',
            title: store.name,
            description,
            images: store.logo ? [{ url: store.logo, alt: store.name }] : undefined,
        },
        twitter: {
            card: 'summary_large_image',
            title: store.name,
            description,
            images: store.logo ? [store.logo] : undefined,
        },
    }
}

export default async function StorePage({ params }: StorePageProps) {
    const { slug } = await params

    return <StorefrontView slug={slug} />
}
