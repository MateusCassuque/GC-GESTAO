'use client'

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { ArrowDownNarrowWideIcon, BikeIcon, Box, ChevronRight } from "lucide-react"
import { useStock } from "@/store"
import { useMemo } from "react"
import { IStockList } from "@/types/deliveryStock"
import { StockTableSkeleton } from "@/app/(dashboard)/products/components/StockTableSkeleton"
import { Button } from "@/components/ui/button"
import { useDeliveryStock } from "@/store/stock/useDeliveryStockModal"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { useRouter } from "next/navigation"
import { formatCurrency } from "@/lib/utils"

type Props = {
    stock: IStockList[]
}

export function DeliveryStockCards({ stock }: Props) {
    const { loading } = useStock()
    const { OpenModal } = useDeliveryStock()
    const { push } = useRouter()

    const FilteredTx = useMemo(() => {
        // return despesas.filter(l => {
        //     const dt = (formDate) ? formatDateNotTime(l.createdAt) === formatDateNotTime(formDate) : true
        //     const ctg = (formCategoria && formCategoria != ' ') ? l.category === formCategoria : true

        //     return ctg && dt
        // })
        return stock
    }, [stock])

    return (
        <>
            {/* Filtros */}
            <div className="sm:flex sm:justify-between mt-12 mb-5">
                <div className="space-y-3">

                    {/* <Controller
                        name="date"
                        control={form.control}
                        render={({ field }) => (
                            <>
                                <Label>Filtrar por Data</Label>
                                <Input
                                    {...field}
                                    className="w-fit"
                                    type="date"
                                />
                            </>
                        )}
                    /> */}
                </div>

                <div className="sm:flex grid grid-cols-2 gap-4">
                    {/* Filtrar Categorias */}

                    {/* <Controller
                        name="categorias"
                        control={form.control}
                        render={({ field }) => (
                            <SelectWithIcon
                                icon={ChartBarDecreasing}
                                notPrimary
                                onChange={field.onChange}
                                options={[...categorias].map(e => {
                                    return {
                                        label: e,
                                        value: e
                                    }
                                })}
                                placeholder="Categória"
                                startOption="Motrar Todas"
                                value={field.value}
                                not_edit
                            />
                        )}
                    /> */}
                </div>

            </div>

            {/* Tabela */}
            <motion.div layout className="mb-20">
                {loading ? <StockTableSkeleton rows={5} /> : (

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {FilteredTx.map((tx) => {
                            return (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    whileHover={{ y: -4 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <Card className="overflow-hidden group cursor-pointer" onClick={() => push(`/parceiros/${tx.deliveryMan?.userId}`)}>
                                        <div className={`h-1 ${'bg-orange-500'}`} />

                                        <CardHeader className="pb-2">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <p className="font-mono text-sm text-muted-foreground">
                                                        Entregador #{tx.deliveryManId.slice(-8)}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                                                        {/* <Clock className="h-3 w-3" /> */}
                                                        {/* {formattedDate} */}
                                                    </p>
                                                </div>

                                                <div className=" flex items-center gap-4">
                                                    {/* <Button variant={'secondary'}
                                                onPointerLeave={(e) => {
                                                    setCopy(false)
                                                }}
                                                className='cursor-pointer'

                                                onClick={async (e) => {
                                                    e.stopPropagation()
                                                    e.preventDefault()
                                                    setCopy(true)
                                                    await copyObjectPretty({
                                                        Cliente: order.customer?.name,
                                                        telefone: order.customer?.user?.telefone,
                                                        Produtos: order.items.map((e) => { return `${e.quantity} - ${e.product?.name}` }),
                                                        Local: order.deliveryAddress,
                                                        Horário: formatDate(order.delivery?.startedAt || ''),
                                                        Total: formatCurrency(order.total),
                                                    })
                                                }}> {copy ? <Check /> : <Copy />} </Button> */}
                                                    {/* <DropdownMenu>
                                                <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                                        <MoreVertical className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuLabel>Ações</DropdownMenuLabel>

                                                    <Form {...form}> <form>
                                                        {
                                                            order.delivery ?
                                                                order.delivery.status === 'ATRIBUIDA' ? <StatusSelect form={form} mode='run' notBord />
                                                                    : order.delivery.status === 'EM_ENTREGA' ? <StatusSelect form={form} mode='stop' notBord />
                                                                        : undefined
                                                                : <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onDeliveryAssignment() }}>
                                                                    <TruckIcon className="h-4 w-4 mr-1 text-orange-500" />
                                                                    Agendar Entrega
                                                                </DropdownMenuItem>
                                                        }

                                                    </form> </Form>

                                                    <DropdownMenuSeparator />

                                                    <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onView() }}>
                                                        <Eye className="mr-2 h-4 w-4" />
                                                        Detalhes
                                                    </DropdownMenuItem>
                                                    {order.status === 'PENDENTE' ? <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onEdit() }}>
                                                        <Edit className="mr-2 h-4 w-4" />
                                                        Editar
                                                    </DropdownMenuItem> : undefined}
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem
                                                        onClick={(e) => { e.stopPropagation(); onDelete() }}
                                                        className="text-red-600 focus:text-red-600"
                                                    >
                                                        <Trash2 className="mr-2 h-4 w-4" />
                                                        Excluir
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu> */}
                                                </div>

                                            </div>
                                        </CardHeader>

                                        <CardContent className="pb-2">
                                            <div className="flex items-center gap-2 mb-3">
                                                <div className={`p-2 rounded-lg ${'bg-orange-50'}`}>
                                                    <BikeIcon className={`h-4 w-4 text-orange-700`} />
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-sm font-medium">{tx.deliveryMan?.name}</span>
                                                        <Badge variant="outline" className="text-xs">
                                                            {tx._sum.quantityRemaining} {tx._sum.quantityRemaining === 1 ? 'item restante' : 'itens restantes'}
                                                        </Badge>
                                                    </div>
                                                    <Progress value={100} className="h-1 mt-1" />
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2 text-sm">
                                                    {/* <User className="h-4 w-4 text-muted-foreground" /> */}
                                                    <span className="truncate"> Quantidade Inicial </span>
                                                    <Badge className="truncate"> {tx._sum.quantityAssigned} </Badge>
                                                </div>
                                                <p className="text-xs text-muted-foreground flex items-center gap-1">
                                                    <Box className="h-3 w-3" />
                                                    {tx._sum.quantitySold} - {(tx._sum.quantitySold || 0) <= 1 ? `Vendido` : 'Vendidos'}
                                                </p>

                                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                    <ArrowDownNarrowWideIcon className="h-4 w-4" />
                                                    <span className="truncate">{tx._sum.quantityReturned} - {(tx._sum.quantityReturned || 0) <= 1 ? 'Devolvido' : 'Devolvidos'} </span>
                                                </div>
                                            </div>
                                        </CardContent>

                                        <CardFooter className="flex justify-between items-center pt-2 border-t">
                                            <div>
                                                <p className="text-xs text-muted-foreground">Total Pendente</p>
                                                <p className="text-lg font-bold">{formatCurrency(tx.totalPendente)}</p>
                                            </div>

                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="opacity-0 group-hover:opacity-100 transition-opacity"
                                                onClick={(e) => { e.stopPropagation(); push(`/parceiros/${tx.deliveryMan?.userId}`) }}
                                            >
                                                <ChevronRight className="h-4 w-4" />
                                            </Button>
                                        </CardFooter>
                                    </Card>
                                </motion.div>
                            )
                        })}
                    </div>
                )}
            </motion.div>
        </>
    )
}