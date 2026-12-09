'use client'

import Link from 'next/link'
import { useStore } from '@/store'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Phone, PhoneCall } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LogoLoading } from '@/components/layout'
import ProductGrid from '../../components/store/product-grid'


export default function StorePage() {
    const { slug } = useParams()
    const { currentStoreSlug, fetchStore, loading } = useStore()
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
    // const [index, setIndex] = useState(0)


    useEffect(() => {
        if (!slug) return
        fetchStore(slug?.toString() || '')
    }, [slug])

    if (loading) return <LogoLoading />

    if (!currentStoreSlug) return <div className="h-screen w-full flex items-center justify-center">
        <p className="text-muted-foreground text-sm ">Loja não encontrada!</p>
    </div>

    return (
        <div className="min-h-screen bg-background text-foreground">

            {/* Header da Loja */}
            <div className="relative h-64 w-full overflow-hidden border-b border-white/10 md:h-96">
                <img
                    src={currentStoreSlug?.logo || '/images/kshop-mark.png'}
                    alt={`Banner da loja ${currentStoreSlug?.name}`}
                    className="h-full w-full object-cover opacity-60"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#05070f] via-[#05070f]/60 to-transparent" />
                <div aria-hidden className="absolute -right-20 top-10 size-64 rounded-full bg-sky-500/20 blur-[100px]" />

                <div className="absolute bottom-6 left-6 right-6">
                    <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">{currentStoreSlug?.name}</h1>
                    <p className="mt-1 text-sm italic text-slate-400">NIF: {currentStoreSlug?.nif}</p>
                </div>
            </div>

            {/* Sobre a Loja */}
            <div className="container relative mx-auto mt-12 px-4">
                <div className="surface rounded-2xl p-6 md:p-8">
                    <h2 className="mb-4 text-2xl font-semibold tracking-tight md:text-3xl">Sobre a loja</h2>
                    <p className="leading-relaxed text-muted-foreground">{currentStoreSlug?.description}</p>
                </div>
            </div>

            {/* Contato e Redes */}
            <div className="container mx-auto px-4 mt-6 mb-12">
                <div className="surface rounded-2xl p-6 md:p-8">
                <h2 className="text-2xl font-semibold tracking-tight mb-4 md:text-3xl">Contacto</h2>
                <div className="flex flex-wrap gap-4">
                    {currentStoreSlug.telefone && (
                        <div className="flex gap-4 items-center">
                            <Button
                                asChild
                                className="bg-green-500 hover:bg-green-600"
                                size={'sm'}
                            >
                                <Link
                                    href={`https://wa.me/${currentStoreSlug.telefone}`}
                                    target="_blank"
                                >
                                    <Phone />
                                    WhatsApp
                                </Link>
                            </Button>

                            <Button
                                className=""
                                asChild
                                size={'sm'}
                                variant={'secondary'}
                            >
                                <Link
                                    href={`tel:${currentStoreSlug.telefone}`}
                                    target="_blank"
                                >
                                    Telefone
                                    <PhoneCall />
                                </Link>
                            </Button>
                        </div>
                    )}

                    {currentStoreSlug.address && (
                        <p className="text-muted-foreground">{currentStoreSlug.address}</p>
                    )}
                </div>
                </div>
            </div>

            {/* Categorias */}
            <div className="container mx-auto px-4 my-10">
                <div className="flex flex-wrap gap-2">
                    <Button
                        variant={!selectedCategory ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setSelectedCategory(null)}
                    >
                        Todas
                    </Button>
                    {currentStoreSlug?.productCategories?.map(cat => (
                        <Button
                            key={cat.id}
                            variant={selectedCategory === cat.id ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setSelectedCategory(cat.id)}
                        >
                            {cat.name}
                        </Button>
                    ))}
                </div>
            </div>

            {/* {currentStoreSlug.products?.length && (
                <div className="relative w-full overflow-hidden mt-6">
                    <motion.div
                        key={currentStoreSlug.products[index].id}
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -100 }}
                        transition={{ duration: 0.5 }}
                        className="flex flex-col md:flex-row items-center justify-center bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 gap-6"
                    >
                        <img
                            src={currentStoreSlug.products[index].productImages[0].url || '/default-product.jpg'}
                            alt={currentStoreSlug.products[index].name}
                            className="w-full md:w-1/3 h-64 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                            <h2 className="text-2xl md:text-3xl font-bold">{currentStoreSlug.products[index].name}</h2>
                            <p className="text-primary text-xl mt-2">{currentStoreSlug.products[index].price.toLocaleString('pt-AO')} Kz</p>
                            <Button className="mt-4">Adicionar ao Carrinho</Button>
                        </div>
                    </motion.div>

                    Navegação
                    <div className="absolute top-1/2 -translate-y-1/2 left-4">
                        <Button onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            setIndex(index - 1)
                        }} variant="outline" size="sm">◀</Button>
                    </div>
                    <div className="absolute top-1/2 -translate-y-1/2 right-4">
                        <Button onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            setIndex(index + 1)
                        }}
                            variant="outline" size="sm">▶</Button>
                    </div>
                </div>
            )} */}


            {/* Produtos */}
            <div className="sm:container sm:mx-4 pb-20">
                <ProductGrid products={currentStoreSlug?.products || []} />
            </div>

            {/* Avaliações */}
            {/* {true && (
                <div className="container mx-auto px-4 my-12">
                    <h2 className="text-2xl md:text-3xl font-bold mb-4">Avaliações</h2>
                    <div className="space-y-4">
                        {currentStoreSlug?.reviews.map((rev: any) => (
                        <Card key={'rev.id'} className="p-4">
                            <div className="flex items-center mb-2">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star key={i} className="text-yellow-400 mr-1" />
                                ))}
                                <span className="ml-2 text-gray-600 dark:text-gray-300">{'rev.userName'}</span>
                            </div>
                            <p className="text-gray-800 dark:text-gray-200">{'rev.comment'}</p>
                        </Card>
                        ))}
                    </div>
                </div>
            )} */}

        </div>
    )
}