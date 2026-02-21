'use client'

import { Fragment, useState, useEffect } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { CustomerInline } from './CustomerInline'
import { ProductSelector } from './ProductSelector'
import { OrderStatus } from '@prisma/client'
import { useOrderStore } from '@/store'
import { OrderFormData } from '@/types'

interface OrderModalProps {
    open: boolean
    onClose: () => void
}

export function OrderModal({ open, onClose }: OrderModalProps) {
    const { selectedOrder, createOrder, updateOrder } = useOrderStore()
    const [formData, setFormData] = useState<OrderFormData>({
        items: [],
        deliveryFee: 0
    })

    useEffect(() => {
        if (selectedOrder) {
            setFormData({
                customerId: selectedOrder.customer.id,
                items: selectedOrder.items.map(item => ({
                    productId: item.product.id,
                    quantity: item.quantity,
                    price: item.price
                })),
                deliveryAddress: selectedOrder.deliveryAddress || undefined,
                deliveryFee: selectedOrder.deliveryFee || 0,
                status: selectedOrder.status
            })
        } else {
            setFormData({ items: [], deliveryFee: 0 })
        }
    }, [selectedOrder])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        // Validação básica
        if (formData.items.length === 0) {
            alert('Adicione pelo menos um produto')
            return
        }

        const storeId = 'store-id-aqui' // Pegar do contexto da loja

        if (selectedOrder) {
            await updateOrder(selectedOrder.id, formData)
        } else {
            await createOrder(storeId, formData)
        }

        onClose()
    }

    const calculateTotal = () => {
        const subtotal = formData.items.reduce(
            (acc, item) => acc + (item.price * item.quantity),
            0
        )
        return subtotal + (formData.deliveryFee || 0)
    }

    return (
        <Transition show={open} as={Fragment}>
            <Dialog onClose={onClose} className="relative z-50">
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-black/30" />
                </Transition.Child>

                <div className="fixed inset-0 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center p-4">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-95"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-95"
                        >
                            <Dialog.Panel className="w-full max-w-4xl transform overflow-hidden rounded-2xl bg-white p-6 shadow-xl transition-all">
                                <Dialog.Title className="text-lg font-medium mb-4">
                                    {selectedOrder ? 'Editar Pedido' : 'Novo Pedido'}
                                </Dialog.Title>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {/* Cliente */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Cliente
                                        </label>
                                        <CustomerInline
                                            value={formData.customerId}
                                            onSelect={(customerId, customerData) => {
                                                setFormData({
                                                    ...formData,
                                                    customerId,
                                                    customer: customerData
                                                })
                                            }}
                                        />
                                    </div>

                                    {/* Produtos */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Produtos
                                        </label>
                                        <ProductSelector
                                            items={formData.items}
                                            onChange={(items) => setFormData({ ...formData, items })}
                                        />
                                    </div>

                                    {/* Entrega */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Endereço de Entrega
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.deliveryAddress || ''}
                                                onChange={(e) => setFormData({
                                                    ...formData,
                                                    deliveryAddress: e.target.value
                                                })}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                                placeholder="Endereço para entrega"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Taxa de Entrega
                                            </label>
                                            <input
                                                type="number"
                                                value={formData.deliveryFee}
                                                onChange={(e) => setFormData({
                                                    ...formData,
                                                    deliveryFee: Number(e.target.value)
                                                })}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                                placeholder="0.00"
                                                step="0.01"
                                            />
                                        </div>
                                    </div>

                                    {/* Status (só para edição) */}
                                    {selectedOrder && (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Status do Pedido
                                            </label>
                                            <select
                                                value={formData.status}
                                                onChange={(e) => setFormData({
                                                    ...formData,
                                                    status: e.target.value as OrderStatus
                                                })}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                            >
                                                <option value="PENDENTE">Pendente</option>
                                                <option value="CONFIRMADA">Confirmada</option>
                                                <option value="EM_PREPARACAO">Em Preparação</option>
                                                <option value="PRONTA">Pronta</option>
                                                <option value="EM_ENTREGA">Em Entrega</option>
                                                <option value="ENTREGUE">Entregue</option>
                                                <option value="CANCELADA">Cancelada</option>
                                            </select>
                                        </div>
                                    )}

                                    {/* Total */}
                                    <div className="border-t pt-4">
                                        <div className="flex justify-between text-lg font-semibold">
                                            <span>Total</span>
                                            <span>
                                                {new Intl.NumberFormat('pt-AO', {
                                                    style: 'currency',
                                                    currency: 'AOA'
                                                }).format(calculateTotal())}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Ações */}
                                    <div className="flex justify-end space-x-3">
                                        <button
                                            type="button"
                                            onClick={onClose}
                                            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
                                        >
                                            Cancelar
                                        </button>
                                        <button
                                            type="submit"
                                            className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
                                        >
                                            {selectedOrder ? 'Atualizar' : 'Criar'} Pedido
                                        </button>
                                    </div>
                                </form>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition>
    )
}