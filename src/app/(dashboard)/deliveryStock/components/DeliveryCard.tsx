'use client'

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { ArrowDownNarrowWideIcon, ArrowLeftRight, ArrowUpDown, BikeIcon, Box, Check, ChevronRight, Copy, DollarSign, MoreVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { copyObjectPretty, formatCurrency } from "@/lib/utils"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useDeliveryStock } from "@/store/stock/useDeliveryStockModal"
import { IStockDelivery } from "@/types/deliveryStock"


interface props {
    deliveryManId?: string
    titulo?: string
    onclick?: boolean
    restante: number
    qtInicial: number
    qtVendido: number
    qtDevolvido: number
    totalPendente?: number
    items?: number
    deliveryStock?: IStockDelivery
}

export const DeliveryStockCard: React.FC<props> = ({ deliveryStock, deliveryManId, onclick, restante, titulo, qtDevolvido, qtInicial, qtVendido, totalPendente, items }) => {
    const { push } = useRouter()
    const [copy, setCopy] = useState(false)
    const { OpenModal } = useDeliveryStock()

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 300 }}
        >
            <Card className={`overflow-hidden group ${onclick ? 'cursor-pointer' : undefined}`} onClick={() => onclick ? push(`/parceiros/${deliveryManId}`) : null}>
                <div className={`h-1 ${'bg-orange-500'}`} />

                <CardHeader className="pb-2">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                            <p className="truncate font-mono text-sm text-muted-foreground">
                                Entregador #{deliveryManId?.slice(-8)}
                            </p>
                            {deliveryStock ?
                                <div className="flex min-w-0 items-center gap-2 text-sm text-muted-foreground">
                                    <DollarSign className="h-4 w-4 shrink-0" />
                                    <span className="truncate">Preço - {formatCurrency(deliveryStock.salePrice||0)} </span>
                                </div>
                                : undefined
                            }
                        </div>

                        {deliveryStock ?
                            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                                <Button variant={'secondary'}
                                    onPointerLeave={() => {
                                        setCopy(false)
                                    }}
                                    className='cursor-pointer'

                                    onClick={async (e) => {
                                        e.stopPropagation()
                                        e.preventDefault()
                                        setCopy(true)
                                        await copyObjectPretty({
                                            Produto: deliveryStock.product?.name,
                                            total: deliveryStock.quantityAssigned,
                                            disponíveis: deliveryStock.quantityRemaining,
                                            vendidos: deliveryStock.quantitySold,
                                            devolvido: deliveryStock.quantityReturned,
                                            Valor_Pendente: formatCurrency(deliveryStock.totalPendente),
                                            Quantidade_Pendente: deliveryStock.totalQtPendente,
                                        })
                                    }}> {copy ? <Check /> : <Copy />} </Button>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                                        <Button variant="ghost" className="h-8 w-8 p-0">
                                            <MoreVertical className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        <DropdownMenuLabel>Ações</DropdownMenuLabel>
                                        {/* <Separator /> */}
                                        <DropdownMenuItem onClick={() => { OpenModal('TRANSFER', deliveryStock) }}><ArrowLeftRight /> Transferir</DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => { OpenModal('RETURN', deliveryStock) }}><ArrowUpDown /> Devolver</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                            : undefined}

                    </div>
                </CardHeader>

                <CardContent className="pb-2">
                    <div className="mb-3 flex items-start gap-2">
                        <div className={`shrink-0 rounded-lg p-2 ${'bg-orange-50'}`}>
                            <BikeIcon className={`h-4 w-4 text-orange-700`} />
                        </div>
                        <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="min-w-0 truncate text-sm font-medium">{titulo}</span>
                                <Badge variant="default" className="max-w-full truncate text-xs">
                                    {restante} {restante === 1 ? 'item restante' : 'itens restantes'}
                                </Badge>
                            </div>
                            <Progress value={100} className="h-1 mt-1" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                            {/* <User className="h-4 w-4 text-muted-foreground" /> */}
                            <span className="truncate"> Total Atribuido </span>
                            <Badge className="truncate" variant={'outline'}> {qtInicial} </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <Box className="h-3 w-3" />
                            {qtVendido} - {qtVendido <= 1 ? `Vendido` : 'Vendidos'}
                        </p>

                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <ArrowDownNarrowWideIcon className="h-4 w-4" />
                            <span className="truncate">{qtDevolvido} - {qtDevolvido <= 1 ? 'Devolvido' : 'Devolvidos'} </span>
                        </div>
                    </div>
                </CardContent>

                {totalPendente ? <CardFooter className="flex-wrap items-center justify-between gap-2 border-t pt-2">
                    {totalPendente && <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">Total Pendente
                            {(items && items <= 1) ? ` de ${items} item`
                                : (items && items >= 1) ? ` de ${items} itens` : undefined}</p>
                        <p className="truncate text-lg font-bold">{formatCurrency(totalPendente)}</p>
                    </div>}

                    {onclick && <Button
                        variant="ghost"
                        size="icon"
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={(e) => { e.stopPropagation(); push(`/parceiros/${deliveryManId}`) }}
                    >
                        <ChevronRight className="h-4 w-4" />
                    </Button>}
                </CardFooter> : undefined}
            </Card>
        </motion.div>
    )
}