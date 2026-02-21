'use client'

import { Fragment, useState } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { TruckIcon } from '@heroicons/react/20/solid'
import { useOrderStore } from '@/store'

interface DeliveryAssignmentProps {
    orderId: string
}

export function DeliveryAssignment({ orderId }: DeliveryAssignmentProps) {
    const [isOpen, setIsOpen] = useState(false)
    const [deliveryMen, setDeliveryMen] = useState<any[]>([])
    const [selected, setSelected] = useState('')
    const { assignDelivery } = useOrderStore()

    const loadDeliveryMen = async () => {
        const response = await fetch('/api/delivery-men?available=true')
        const data = await response.json()
        setDeliveryMen(data)
    }

    const handleAssign = async () => {
        if (!selected) return
        await assignDelivery(orderId, selected)
        setIsOpen(false)
    }

    return (
        <>
            <button
                onClick={() => {
                    loadDeliveryMen()
                    setIsOpen(true)
                }}
                className="text-indigo-600 hover:text-indigo-900 inline-flex items-center"
            >
                <TruckIcon className="h-4 w-4 mr-1" />
                Atribuir
            </button>

            <Transition show={isOpen} as={Fragment}>
                <Dialog onClose={() => setIsOpen(false)} className="relative z-50">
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
                                <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 shadow-xl">
                                    <Dialog.Title className="text-lg font-medium mb-4">
                                        Atribuir Entregador
                                    </Dialog.Title>

                                    <div className="space-y-4">
                                        <select
                                            value={selected}
                                            onChange={(e) => setSelected(e.target.value)}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                        >
                                            <option value="">Selecione um entregador...</option>
                                            {deliveryMen.map((dm) => (
                                                <option key={dm.id} value={dm.id}>
                                                    {dm.user.name} - {dm.fone || 'Sem telefone'}
                                                </option>
                                            ))}
                                        </select>

                                        <div className="flex justify-end space-x-3">
                                            <button
                                                onClick={() => setIsOpen(false)}
                                                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
                                            >
                                                Cancelar
                                            </button>
                                            <button
                                                onClick={handleAssign}
                                                disabled={!selected}
                                                className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:opacity-50"
                                            >
                                                Atribuir
                                            </button>
                                        </div>
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    )
}