'use client'

import { useOrderModal } from "@/store/orderModalStore"
import { OrderModal } from "../components/OrderModal/OrderModal"
import { useOrderStore, useUserStore } from "@/store"
import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { EventeTimeLine } from "./components/eventeTimeLine"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, XCircle, FileText, PhoneCall, Loader2, Truck, MessageSquare, Trash2, MessageCircleMore, Star, ArrowLeft, Package } from "lucide-react"
import { SkeletonOrderPage } from "./components/skeletonOrderPage"
import { formatCurrency, formatDate } from "@/lib/utils"
import { Separator } from "@/components/ui/separator"
import { FreelaAviso } from "@/components/shared/modalAviso"
import { useTransactionsModal } from "../../finances/components/modalTransactions/useModal"
import TransactionsModal from "../../finances/components/modalTransactions/modal"
import { ModalBluer } from "@/components/shared/modalBlur"
import { ComentForm } from "./components/comentForm"
import { PageHeader } from "@/components/layout/PageHeader"
import Link from "next/link"

export default function OrderIdPage() {
    const { orderId } = useParams()
    const { fetchOrderById, marcarEntrega, cancelar, isLoading, currentOrder, } = useOrderStore()
    const { closeModal, openDeliveryAssignment } = useOrderModal()
    const { currentUser } = useUserStore()
    const [open, setOpen] = useState(false)
    const [openComment, setOpenComment] = useState(false)
    const { openModal } = useTransactionsModal()
    const owner = (currentUser?.role === 'STORE_OWNER' || currentUser?.role === 'STORE_SALES') && currentOrder?.store?.id === currentUser?.storeId
    const ownerDeliver = (currentUser?.role === 'STORE_OWNER' || currentUser?.role === 'STORE_SALES' || currentUser?.role === 'DELIVERY') && currentOrder?.store?.id === currentUser?.storeId

    useEffect(() => {
        if (orderId) {
            fetchOrderById(orderId.toString())
        }
    }, [orderId, currentUser])

    const emEntrega = async (id: string) => {
        const res = await marcarEntrega(id)
        if (res) fetchOrderById(id)
    }

    const cancel = async (id: string) => {
        const res = await cancelar(id)
        if (res) fetchOrderById(id)
    }


    const finish = async (id: string) => {
        openModal('COMPLETE_ORDER', undefined, undefined, undefined, id)
        setOpen(false)
    }



    if (isLoading) return <SkeletonOrderPage />
    if (!currentOrder) return <div className="">
        <p>Pedido não encontrado</p>
    </div>

    const review = currentOrder.reviews[0]

    return (
        <div className={`mx-auto max-w-4xl space-y-6 ${open ? 'blur-xs' : ''}`}>
            {/* Cabeçalho */}
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <PageHeader
                    icon={Package}
                    title={`Pedido #${orderId?.toString().substring(0, 9)}`}
                    description="Detalhes completos do pedido"
                    badge={
                        <Badge
                            variant={currentOrder?.status === "EM_ENTREGA" ? "default" : currentOrder?.status === "ENTREGUE" ? "secondary" : "outline"}
                            className={`text-sm px-3 py-1 ${(currentOrder?.status === "ENTREGUE" || currentOrder?.status === "CANCELADA") ? '' : 'animate-pulse'}`}
                        >
                            {currentOrder?.status === 'EM_ENTREGA' ? 'EM ROTA' : currentOrder?.status}
                        </Badge>
                    }
                    actions={
                        <Button variant="outline" size="sm" asChild>
                            <Link href="/orders">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Voltar
                            </Link>
                        </Button>
                    }
                />
            </motion.div>

            {/* Infos principais */}
            <Card className="shadow-md rounded-2xl">
                <CardHeader>
                    <CardTitle>Informações do Pedido</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                    <p><strong>Items:</strong>
                        {currentOrder?.items.map(it => (
                            <span key={it.id}>{` ${it.quantity}x - ${it.product?.name} - ${formatCurrency(it.price)};`}</span>
                        ))}
                    </p>

                    {!ownerDeliver
                        ?
                        <p><strong>Loja:</strong> {currentOrder?.store?.name}</p>
                        :
                        <p><strong>Cliente:</strong> {currentOrder?.customer.name}</p>
                    }

                    {currentOrder?.delivery?.startedAt && <p><strong>Data de início:</strong> {formatDate(currentOrder.delivery.startedAt, true) || 'Indefinido'}</p>}
                    {currentOrder?.delivery?.completedAt && <p><strong>Data de término:</strong> {formatDate(currentOrder.delivery.completedAt, true) || 'Indefinido'}</p>}

                    {ownerDeliver ?
                        <div className="flex justify-end">
                            {currentOrder?.status != 'CANCELADA' &&
                                <a href={`tel:${currentOrder?.customer.user?.telefone}`}>
                                    <Button variant="secondary" className="flex items-center gap-2">
                                        <PhoneCall className="w-4 h-4" /> Contactar {currentOrder?.customer?.name}
                                    </Button>
                                </a>
                            }
                        </div>
                        :
                        <div className="flex justify-end">
                            {currentOrder?.status != 'CANCELADA' && <a href={`tel:${currentOrder?.store?.telefone}`}>
                                <Button variant="secondary" className="flex items-center gap-2">
                                    <PhoneCall className="w-4 h-4" /> Contactar {currentOrder?.store?.name}
                                </Button>
                            </a>}
                        </div>
                    }
                </CardContent>
            </Card>

            {/* Proposta aceita */}
            <Card className="shadow-md rounded-2xl">
                <CardHeader>
                    <CardTitle>Resumo</CardTitle>
                </CardHeader>

                <CardContent className="space-y-2 text-sm">
                    {currentOrder?.deliveryAddress ?
                        <p> <strong>{`Local de ${ownerDeliver ? 'Entrega' : 'Recebimento'}:`}</strong> {currentOrder.deliveryAddress} </p> : null
                    }

                    {currentOrder?.delivery?.deliveryMan?.name && currentUser?.role != 'DELIVERY' ?
                        <p> <strong>Entregador</strong> {currentOrder?.delivery?.deliveryMan?.name}  </p> : null
                    }

                    <Separator />

                    {currentOrder?.total ? <p><strong>Subtotal:</strong> {formatCurrency(currentOrder.total - (currentOrder?.deliveryFee || 0))}</p> : null}
                    {currentOrder?.deliveryFee ? <p><strong>Entrega:</strong> {formatCurrency(currentOrder.deliveryFee)}</p> : null}
                    {currentOrder?.total ? <p className="text-end text-lg font-medium text-green-950"><strong>Total:</strong> {formatCurrency(currentOrder.total)}</p> : null}

                    {/* Painel lateral animado */}
                    {owner && <div className="flex w-full justify-end">
                        {!currentOrder?.delivery?.deliveryMan?.name ?
                            <Button className="flex items-center gap-2 cursor-pointer" variant={'outline'} onClick={(e) => {
                                e.stopPropagation()
                                e.preventDefault()
                                openDeliveryAssignment(currentOrder)
                            }}>
                                <Truck className="w-4 h-4" />
                                Atribuir Entregador
                            </Button>
                            : null
                        }
                    </div>}

                </CardContent>
            </Card>

            {/* Ações de gestão */}
            {ownerDeliver && currentOrder?.delivery?.deliveryMan?.name ? <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
                {currentOrder.status === 'EM_ENTREGA' && owner ?
                    <FreelaAviso
                        Icon={CheckCircle}
                        textButton="Entregue"
                        tyColor="success"
                        titulo="Finalizar Pedido"
                        open={open}
                        setOpen={setOpen}
                        isCancel
                        isContinuar
                        continuar={() => finish(currentOrder.id)}
                        descricao={<div className="my-5 mx-auto">
                            <p> Tem certeza que pretende marcar o Pedido como finalizado ? </p>
                        </div>}
                    /> : null
                }
                {currentOrder.status != 'ENTREGUE' && currentOrder?.status != 'EM_ENTREGA' ?
                    <FreelaAviso
                        Icon={Truck}
                        key={'emRota'}
                        textButton="Em Rota"
                        tyColor="rota"
                        isCancel
                        isContinuar
                        continuar={() => emEntrega(currentOrder.id)}
                        titulo="Marca Em Rota"
                        descricao={<div className="my-5 mx-auto">
                            <p> Tem certeza que pretende marcar o Pedido em Rota ? </p>
                        </div>}
                    />
                    : null}

                {currentOrder?.status != 'ENTREGUE' && currentOrder?.status != 'CANCELADA' && owner &&
                    <FreelaAviso
                        Icon={Trash2}
                        key={'cancel'}
                        textButton="Cancelar Pedido"
                        type="destructive"
                        isCancel
                        isContinuar
                        continuar={() => cancel(currentOrder.id)}
                        titulo="Marca Cancelada"
                        descricao={<div className="my-5 mx-auto">
                            <p> Tem certeza que pretende Cancelar Pedido ? </p>
                        </div>}
                    />
                }
            </motion.div> :
                <>
                    {currentOrder.status === 'ENTREGUE' && !currentOrder.reviews?.length ?
                        <Button className="flex items-center gap-2" onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            setOpenComment(true)
                        }}>
                            <MessageSquare className="w-4 h-4" /> Enviar Comentário
                        </Button> : null
                    }
                </>
            }

            {review ?
                <Card className="shadow-md rounded-2xl">
                    <CardHeader>
                        <CardTitle>Valiação</CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-2 text-sm">
                        <p className="flex items-center gap-3">
                            <strong>{review.userName}</strong>
                            {[...Array(review.rating)].map((_, i) => (
                                <Star className="text-amber-400 w-4 h-4" fill="#ffb900"/>
                            ))}
                        </p>
                        <Separator />
                        <p>{review.comment}</p>
                    </CardContent>
                </Card> : null
            }

            {/* Timeline de eventos */}
            <EventeTimeLine atividades={currentOrder?.orderHistories || []} />
            <OrderModal onClose={() => { closeModal() }} />
            <TransactionsModal />
            <ModalBluer
                title={`Avaliação de Atendimento`}
                Icon={MessageCircleMore}
                open={openComment}
                onChange={setOpenComment}
                position="end"
                size="large"
                corpo={
                    <div className="flex ">
                        <ComentForm
                            userId={currentUser?.id || ''}
                            userName={currentUser?.name || ''}
                            productId={currentOrder.items[0].productId || ''}
                            orderId={currentOrder.id}
                        />
                    </div>
                }
            />
        </div>
    )
}