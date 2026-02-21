'use client'

import { Fragment, useState, useEffect } from 'react'
import { Listbox, Transition, Menu } from '@headlessui/react'
import {
    FunnelIcon,
    ChevronDownIcon,
    CalendarIcon,
    XMarkIcon,
    ArrowPathIcon
} from '@heroicons/react/20/solid'
import { useOrderStore } from '@/store'
import { OrderStatus } from '@prisma/client'

const statusOptions = [
    { value: 'PENDENTE', label: 'Pendente', color: 'bg-yellow-100 text-yellow-800' },
    { value: 'CONFIRMADA', label: 'Confirmada', color: 'bg-blue-100 text-blue-800' },
    { value: 'EM_PREPARACAO', label: 'Em Preparação', color: 'bg-purple-100 text-purple-800' },
    { value: 'PRONTA', label: 'Pronta', color: 'bg-green-100 text-green-800' },
    { value: 'EM_ENTREGA', label: 'Em Entrega', color: 'bg-indigo-100 text-indigo-800' },
    { value: 'ENTREGUE', label: 'Entregue', color: 'bg-green-100 text-green-800' },
    { value: 'CANCELADA', label: 'Cancelada', color: 'bg-red-100 text-red-800' }
]

const periodOptions = [
    { value: 'today', label: 'Hoje' },
    { value: 'yesterday', label: 'Ontem' },
    { value: 'week', label: 'Esta Semana' },
    { value: 'month', label: 'Este Mês' },
    { value: 'custom', label: 'Personalizado' }
]

interface OrderFiltersProps {
    storeId: string
}

export function OrderFilters({ storeId }: OrderFiltersProps) {
    const { filters, setFilters, fetchOrders } = useOrderStore()
    const [selectedStatus, setSelectedStatus] = useState<string[]>([])
    const [selectedPeriod, setSelectedPeriod] = useState('today')
    const [customDateRange, setCustomDateRange] = useState({
        start: '',
        end: ''
    })
    const [showCustomDates, setShowCustomDates] = useState(false)

    // Aplicar filtros
    const applyFilters = () => {
        setFilters({
            status: selectedStatus.length === 1 ? selectedStatus[0] as OrderStatus : undefined,
            dateFrom: customDateRange.start ? new Date(customDateRange.start) : undefined,
            dateTo: customDateRange.end ? new Date(customDateRange.end) : undefined
        })
    }

    // Efeito para buscar quando filtros mudam
    useEffect(() => {
        fetchOrders(storeId)
    }, [filters, storeId, fetchOrders])

    // Limpar filtros
    const clearFilters = () => {
        setSelectedStatus([])
        setSelectedPeriod('today')
        setCustomDateRange({ start: '', end: '' })
        setShowCustomDates(false)
        setFilters({})
    }

    // Contar filtros ativos
    const activeFiltersCount = [
        ...selectedStatus,
        selectedPeriod !== 'today' ? selectedPeriod : null,
        customDateRange.start ? 'date' : null
    ].filter(Boolean).length

    return (
        <div className="bg-white rounded-lg shadow p-4 space-y-4">
            {/* Barra de filtros */}
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                    <FunnelIcon className="h-5 w-5 text-gray-400" />
                    <h3 className="text-sm font-medium text-gray-700">Filtros</h3>
                    {activeFiltersCount > 0 && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                            {activeFiltersCount} ativo{activeFiltersCount > 1 ? 's' : ''}
                        </span>
                    )}
                </div>

                <button
                    onClick={clearFilters}
                    className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700"
                >
                    <ArrowPathIcon className="h-4 w-4 mr-1" />
                    Limpar filtros
                </button>
            </div>

            {/* Grid de filtros */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {/* Filtro por Status */}
                <div className="space-y-1">
                    <label className="block text-xs font-medium text-gray-500">
                        Status
                    </label>
                    <Menu as="div" className="relative">
                        <Menu.Button className="w-full inline-flex items-center justify-between px-3 py-2 border border-gray-300 rounded-md bg-white text-sm text-gray-700 hover:bg-gray-50">
                            <span className="truncate">
                                {selectedStatus.length === 0
                                    ? 'Todos os status'
                                    : selectedStatus.length === 1
                                        ? statusOptions.find(s => s.value === selectedStatus[0])?.label
                                        : `${selectedStatus.length} selecionados`}
                            </span>
                            <ChevronDownIcon className="h-4 w-4 text-gray-400" />
                        </Menu.Button>

                        <Transition
                            as={Fragment}
                            enter="transition ease-out duration-100"
                            enterFrom="transform opacity-0 scale-95"
                            enterTo="transform opacity-100 scale-100"
                            leave="transition ease-in duration-75"
                            leaveFrom="transform opacity-100 scale-100"
                            leaveTo="transform opacity-0 scale-95"
                        >
                            <Menu.Items className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-md py-1 text-sm max-h-60 overflow-auto">
                                {statusOptions.map((status) => (
                                    <Menu.Item key={status.value}>
                                        {({ active }) => (
                                            <div
                                                onClick={() => {
                                                    setSelectedStatus(prev =>
                                                        prev.includes(status.value)
                                                            ? prev.filter(s => s !== status.value)
                                                            : [...prev, status.value]
                                                    )
                                                }}
                                                className={`px-3 py-2 cursor-pointer flex items-center justify-between ${active ? 'bg-gray-100' : ''
                                                    }`}
                                            >
                                                <div className="flex items-center space-x-2">
                                                    <input
                                                        type="checkbox"
                                                        checked={selectedStatus.includes(status.value)}
                                                        onChange={() => { }}
                                                        className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                                    />
                                                    <span className={`px-2 py-0.5 rounded-full text-xs ${status.color}`}>
                                                        {status.label}
                                                    </span>
                                                </div>
                                            </div>
                                        )}
                                    </Menu.Item>
                                ))}
                            </Menu.Items>
                        </Transition>
                    </Menu>
                </div>

                {/* Filtro por Período */}
                <div className="space-y-1">
                    <label className="block text-xs font-medium text-gray-500">
                        Período
                    </label>
                    <Listbox value={selectedPeriod} onChange={setSelectedPeriod}>
                        <div className="relative">
                            <Listbox.Button className="w-full inline-flex items-center justify-between px-3 py-2 border border-gray-300 rounded-md bg-white text-sm text-gray-700 hover:bg-gray-50">
                                <span className="flex items-center">
                                    <CalendarIcon className="h-4 w-4 text-gray-400 mr-2" />
                                    {periodOptions.find(p => p.value === selectedPeriod)?.label}
                                </span>
                                <ChevronDownIcon className="h-4 w-4 text-gray-400" />
                            </Listbox.Button>

                            <Transition
                                as={Fragment}
                                leave="transition ease-in duration-100"
                                leaveFrom="opacity-100"
                                leaveTo="opacity-0"
                            >
                                <Listbox.Options className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-md py-1 text-sm">
                                    {periodOptions.map((option) => (
                                        <Listbox.Option
                                            key={option.value}
                                            value={option.value}
                                            className={({ active }) =>
                                                `relative cursor-default select-none py-2 px-3 ${active ? 'bg-indigo-600 text-white' : 'text-gray-900'
                                                }`
                                            }
                                        >
                                            {option.label}
                                        </Listbox.Option>
                                    ))}
                                </Listbox.Options>
                            </Transition>
                        </div>
                    </Listbox>
                </div>

                {/* Datas personalizadas (aparecem quando seleciona "custom") */}
                {selectedPeriod === 'custom' && (
                    <>
                        <div className="space-y-1">
                            <label className="block text-xs font-medium text-gray-500">
                                Data Inicial
                            </label>
                            <input
                                type="date"
                                value={customDateRange.start}
                                onChange={(e) => setCustomDateRange(prev => ({
                                    ...prev,
                                    start: e.target.value
                                }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="block text-xs font-medium text-gray-500">
                                Data Final
                            </label>
                            <input
                                type="date"
                                value={customDateRange.end}
                                onChange={(e) => setCustomDateRange(prev => ({
                                    ...prev,
                                    end: e.target.value
                                }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                            />
                        </div>
                    </>
                )}

                {/* Botão aplicar (para filtros que não são automáticos) */}
                {selectedPeriod === 'custom' && (
                    <div className="flex items-end">
                        <button
                            onClick={applyFilters}
                            className="w-full px-4 py-2 bg-indigo-600 text-white rounded-md text-sm hover:bg-indigo-700"
                        >
                            Aplicar
                        </button>
                    </div>
                )}
            </div>

            {/* Tags de filtros ativos */}
            {activeFiltersCount > 0 && (
                <div className="flex flex-wrap gap-2 pt-2 border-t">
                    {selectedStatus.map(status => {
                        const option = statusOptions.find(s => s.value === status)
                        return (
                            <span
                                key={status}
                                className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-gray-100 text-gray-700"
                            >
                                {option?.label}
                                <button
                                    onClick={() => {
                                        setSelectedStatus(prev => prev.filter(s => s !== status))
                                        setTimeout(() => applyFilters(), 0)
                                    }}
                                    className="ml-1 text-gray-400 hover:text-gray-600"
                                >
                                    <XMarkIcon className="h-3 w-3" />
                                </button>
                            </span>
                        )
                    })}

                    {selectedPeriod !== 'today' && selectedPeriod !== 'custom' && (
                        <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-gray-100 text-gray-700">
                            {periodOptions.find(p => p.value === selectedPeriod)?.label}
                            <button
                                onClick={() => {
                                    setSelectedPeriod('today')
                                    applyFilters()
                                }}
                                className="ml-1 text-gray-400 hover:text-gray-600"
                            >
                                <XMarkIcon className="h-3 w-3" />
                            </button>
                        </span>
                    )}

                    {customDateRange.start && (
                        <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-gray-100 text-gray-700">
                            {new Date(customDateRange.start).toLocaleDateString()}
                            {customDateRange.end && ` - ${new Date(customDateRange.end).toLocaleDateString()}`}
                            <button
                                onClick={() => {
                                    setCustomDateRange({ start: '', end: '' })
                                    setSelectedPeriod('today')
                                    applyFilters()
                                }}
                                className="ml-1 text-gray-400 hover:text-gray-600"
                            >
                                <XMarkIcon className="h-3 w-3" />
                            </button>
                        </span>
                    )}
                </div>
            )}
        </div>
    )
}