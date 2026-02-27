'use client'

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useOrderModal } from '@/store/orderModalStore'
import { TruckIcon } from '@heroicons/react/20/solid'

const statusConfig = {
    PENDENTE: { label: 'Pendente', color: 'bg-yellow-500' },
    EM_PREPARACAO: { label: 'Em Preparação', color: 'bg-purple-500' },
    PRONTA: { label: 'Pronta', color: 'bg-green-500' },
    CONFIRMADA: { label: 'Confirmada', color: 'bg-blue-500' },
    EM_ENTREGA: { label: 'Em Rota', color: 'bg-orange-500' },
    ENTREGUE: { label: 'Entregue', color: 'bg-emerald-500' },
    CANCELADA: { label: 'Cancelada', color: 'bg-red-500' },
}

export function StatusSelect({ form, mode: modeState, notBord }: { form: any, notBord?: boolean, mode: 'create' | 'run' | 'stop' }) {
    const statusList = modeState === 'create' ? Object.entries(statusConfig).filter(([key, conf]) => key === 'PENDENTE' || key === 'EM_PREPARACAO' || key === 'CONFIRMADA')
        : modeState === 'run' ? Object.entries(statusConfig).filter(([key, conf]) => key === 'EM_ENTREGA')
            : Object.entries(statusConfig).filter(([key, conf]) => key === 'ENTREGUE' || key === 'CANCELADA')

    const { mode } = useOrderModal()


    return (
        <>{mode !== 'view' && <FormField
            name="status"
            control={form.control}
            render={({ field }) => (
                <FormItem>
                    {notBord ? undefined : <FormLabel>Status do Pedido</FormLabel>}
                    <Select onValueChange={field.onChange} defaultValue={field.value} >
                        <FormControl>
                            <SelectTrigger className={`${notBord ? 'border-none' : ''}`} onClick={(e) => {
                                e.stopPropagation()
                            }}>
                                <TruckIcon className='text-primary' />
                                <SelectValue placeholder={notBord ? 'Alterar o status' : 'Selecione o status'} />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent side='top'>
                            {statusList.map(([key, config]) => (
                                <SelectItem key={key} value={key} onClick={e => {
                                    e.stopPropagation()
                                }}>
                                    <div className="flex items-center gap-2">
                                        <div className={`w-2 h-2 rounded-full ${config.color}`} />
                                        {(modeState === 'run' || modeState === 'stop') ? 'Marcar' : undefined} {config.label}
                                    </div>
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <FormMessage />
                </FormItem>
            )}
        />}</>
    )
}

export function StatusSelected() {
    const { editingOrder, mode } = useOrderModal()
    const config = Object.entries(statusConfig).find((e, con) => e[0] == editingOrder?.status)?.[1]
    return (
        <>
            {mode === 'view' &&
                <div className="flex items-center gap-2 -mt-2 ">
                    <strong>Estado:</strong>
                    <div className={`w-2 h-2 rounded-full text-sm ${config?.color}`} />
                    {config?.label}
                </div>
            }

        </>
    )
}