'use client'

import { useState } from 'react'
import { Combobox } from '@headlessui/react'
import { CheckIcon, ChevronUpDownIcon } from '@heroicons/react/20/solid'
import { CustomerInlineData } from '@/types'

interface CustomerInlineProps {
    value?: string
    onSelect: (customerId: string, customerData?: CustomerInlineData) => void
}

export function CustomerInline({ value, onSelect }: CustomerInlineProps) {
    const [query, setQuery] = useState('')
    const [customers, setCustomers] = useState<any[]>([])
    const [showNewForm, setShowNewForm] = useState(false)
    const [newCustomer, setNewCustomer] = useState<CustomerInlineData>({
        name: '',
        fone: '',
        address: ''
    })

    // Buscar clientes (implementar chamada API)
    const searchCustomers = async (search: string) => {
        if (search.length < 2) return
        // Fetch customers from API
        const response = await fetch(`/api/customers?search=${search}`)
        const data = await response.json()
        setCustomers(data)
    }

    const handleCreateCustomer = async () => {
        if (!newCustomer.name) return

        const response = await fetch('/api/customers', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newCustomer)
        })

        const customer = await response.json()
        onSelect(customer.id, newCustomer)
        setShowNewForm(false)
        setNewCustomer({ name: '', fone: '', address: '' })
    }

    if (showNewForm) {
        return (
            <div className="space-y-3 p-4 border rounded-lg">
                <input
                    type="text"
                    placeholder="Nome do cliente *"
                    value={newCustomer.name}
                    onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    autoFocus
                />
                <input
                    type="tel"
                    placeholder="Telefone"
                    value={newCustomer.fone}
                    onChange={(e) => setNewCustomer({ ...newCustomer, fone: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
                <input
                    type="text"
                    placeholder="Endereço"
                    value={newCustomer.address}
                    onChange={(e) => setNewCustomer({ ...newCustomer, address: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
                <div className="flex space-x-2">
                    <button
                        onClick={handleCreateCustomer}
                        className="px-3 py-1 bg-indigo-600 text-white rounded-md text-sm"
                    >
                        Salvar Cliente
                    </button>
                    <button
                        onClick={() => setShowNewForm(false)}
                        className="px-3 py-1 bg-gray-200 text-gray-700 rounded-md text-sm"
                    >
                        Cancelar
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-2">
            <Combobox value={value} onChange={(id: string | null) => {
                const customer = customers.find(c => c.id === id)
                onSelect(id || '', customer)
            }}>
                <div className="relative">
                    <Combobox.Input
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        displayValue={(id: string) => {
                            const customer = customers.find(c => c.id === id)
                            return customer ? customer.name : ''
                        }}
                        onChange={(e) => {
                            setQuery(e.target.value)
                            searchCustomers(e.target.value)
                        }}
                        placeholder="Buscar cliente existente..."
                    />
                    <Combobox.Button className="absolute inset-y-0 right-0 flex items-center pr-2">
                        <ChevronUpDownIcon className="h-5 w-5 text-gray-400" />
                    </Combobox.Button>
                </div>

                <Combobox.Options className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 shadow-lg">
                    {customers.map((customer) => (
                        <Combobox.Option
                            key={customer.id}
                            value={customer.id}
                            className={({ active }) =>
                                `relative cursor-default select-none py-2 pl-10 pr-4 ${active ? 'bg-indigo-600 text-white' : 'text-gray-900'
                                }`
                            }
                        >
                            {({ selected, active }) => (
                                <>
                                    <span className={`block truncate ${selected ? 'font-medium' : 'font-normal'}`}>
                                        {customer.name}
                                    </span>
                                    {customer.fone && (
                                        <span className={`block truncate text-sm ${active ? 'text-indigo-200' : 'text-gray-500'}`}>
                                            {customer.fone}
                                        </span>
                                    )}
                                    {selected && (
                                        <span className={`absolute inset-y-0 left-0 flex items-center pl-3 ${active ? 'text-white' : 'text-indigo-600'
                                            }`}>
                                            <CheckIcon className="h-5 w-5" />
                                        </span>
                                    )}
                                </>
                            )}
                        </Combobox.Option>
                    ))}
                </Combobox.Options>
            </Combobox>

            <button
                onClick={() => setShowNewForm(true)}
                className="text-sm text-indigo-600 hover:text-indigo-800"
            >
                + Novo Cliente
            </button>
        </div>
    )
}