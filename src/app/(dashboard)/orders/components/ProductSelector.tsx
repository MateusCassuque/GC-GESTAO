'use client'

import { useState, useEffect } from 'react'
import { PlusIcon, TrashIcon } from '@heroicons/react/20/solid'

interface ProductItem {
    productId: string
    quantity: number
    price: number
}

interface ProductSelectorProps {
    items: ProductItem[]
    onChange: (items: ProductItem[]) => void
}

export function ProductSelector({ items, onChange }: ProductSelectorProps) {
    const [products, setProducts] = useState<any[]>([])
    const [selectedProduct, setSelectedProduct] = useState('')

    // Buscar produtos da loja
    useEffect(() => {
        const fetchProducts = async () => {
            const response = await fetch('/api/products?storeId=store-id-aqui')
            const data = await response.json()
            setProducts(data)
        }
        fetchProducts()
    }, [])

    const addProduct = () => {
        if (!selectedProduct) return

        const product = products.find(p => p.id === selectedProduct)
        if (!product) return

        // Verifica se produto já existe
        const exists = items.some(item => item.productId === selectedProduct)
        if (exists) {
            // Incrementa quantidade
            onChange(items.map(item =>
                item.productId === selectedProduct
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            ))
        } else {
            // Adiciona novo
            onChange([
                ...items,
                {
                    productId: product.id,
                    quantity: 1,
                    price: product.price
                }
            ])
        }
        setSelectedProduct('')
    }

    const removeProduct = (productId: string) => {
        onChange(items.filter(item => item.productId !== productId))
    }

    const updateQuantity = (productId: string, quantity: number) => {
        if (quantity < 1) {
            removeProduct(productId)
            return
        }
        onChange(items.map(item =>
            item.productId === productId
                ? { ...item, quantity }
                : item
        ))
    }

    return (
        <div className="space-y-4">
            {/* Seletor de produto */}
            <div className="flex space-x-2">
                <select
                    value={selectedProduct}
                    onChange={(e) => setSelectedProduct(e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md"
                >
                    <option value="">Selecione um produto...</option>
                    {products.map(product => (
                        <option key={product.id} value={product.id}>
                            {product.name} - {new Intl.NumberFormat('pt-AO', {
                                style: 'currency',
                                currency: 'AOA'
                            }).format(product.price)} (Stock: {product.stock})
                        </option>
                    ))}
                </select>
                <button
                    onClick={addProduct}
                    className="px-3 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                >
                    <PlusIcon className="h-5 w-5" />
                </button>
            </div>

            {/* Lista de produtos selecionados */}
            <div className="space-y-2">
                {items.map((item) => {
                    const product = products.find(p => p.id === item.productId)
                    if (!product) return null

                    return (
                        <div key={item.productId} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                            <div className="flex-1">
                                <div className="font-medium">{product.name}</div>
                                <div className="text-sm text-gray-500">
                                    {new Intl.NumberFormat('pt-AO', {
                                        style: 'currency',
                                        currency: 'AOA'
                                    }).format(item.price)} / un
                                </div>
                            </div>

                            <div className="flex items-center space-x-2">
                                <input
                                    type="number"
                                    min="1"
                                    value={item.quantity}
                                    onChange={(e) => updateQuantity(item.productId, parseInt(e.target.value) || 1)}
                                    className="w-20 px-2 py-1 border border-gray-300 rounded-md text-center"
                                />
                                <div className="w-24 text-right font-medium">
                                    {new Intl.NumberFormat('pt-AO', {
                                        style: 'currency',
                                        currency: 'AOA'
                                    }).format(item.price * item.quantity)}
                                </div>
                                <button
                                    onClick={() => removeProduct(item.productId)}
                                    className="p-1 text-red-600 hover:text-red-800"
                                >
                                    <TrashIcon className="h-5 w-5" />
                                </button>
                            </div>
                        </div>
                    )
                })}
            </div>

            {items.length === 0 && (
                <p className="text-center text-gray-400 py-4">
                    Nenhum produto selecionado
                </p>
            )}
        </div>
    )
}