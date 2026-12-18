'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import {
    ArrowLeft,
    CheckCircle,
    Clock,
    Copy,
    Eye,
    EyeOff,
    MapPin,
    MessageCircleMore,
    MessageSquare,
    Package,
    PhoneCall,
    Receipt,
    Settings2,
    ShoppingBag,
    Star,
    Store,
    Trash2,
    Truck,
    User,
} from 'lucide-react'
import { useOrderModal } from '@/store/orderModalStore'
import { OrderModal } from '../components/OrderModal/OrderModal'
import { useOrderStore, useUserStore } from '@/store'
import { EventeTimeLine } from './components/eventeTimeLine'
import { SkeletonOrderPage } from './components/skeletonOrderPage'
import { ComentForm } from './components/comentForm'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { PageHeader } from '@/components/layout/PageHeader'
import { SectionCard } from '@/components/layout/SectionCard'
import { FreelaAviso } from '@/components/shared/modalAviso'
import { ModalBluer } from '@/components/shared/modalBlur'
import { useTransactionsModal } from '../../finances/components/modalTransactions/useModal'
import TransactionsModal from '../../finances/components/modalTransactions/modal'
import { ORDER_STATUS_META } from '../components/orders-overview'
import { copyObjectPretty, formatCurrency, formatDate, cn } from '@/lib/utils'

export default function OrderIdPage() {
    const { orderId } = useParams()
    const router = useRouter()
    const { fetchOrderById, marcarEntrega, cancelar, isLoading, currentOrder } = useOrderStore()
    const { closeModal, openDeliveryAssignment } = useOrderModal()
    const { currentUser } = useUserStore()
    const [open, setOpen] = useState(false)
    const [openComment, setOpenComment] = useState(false)
    const [showSummary, setShowSummary] = useState(true)
    const [copied, setCopied] = useState(false)
    const { openModal } = useTransactionsModal()

    const role = currentUser?.role
    const canOpenOrdersList =
        role === 'STORE_OWNER' ||
        role === 'STORE_STAFF' ||
        role === 'STORE_STOCK' ||
        role === 'STORE_SALES'
    const fallbackHref = canOpenOrdersList ? '/orders' : '/perfil'
    const fallbackLabel = canOpenOrdersList
        ? 'Voltar aos pedidos'
        : 'Voltar ao painel'

    const handleBack = () => {
        // Volta ao contexto anterior (ex.: perfil do cliente/entregador, lista
        // de encomendas, painel) em vez de forçar sempre /orders.
        if (typeof window !== 'undefined' && window.history.length > 1) {
            router.back()
            return
        }
        router.push(fallbackHref)
    }

    const owner =
        (currentUser?.role === 'STORE_OWNER' || currentUser?.role === 'STORE_SALES') &&
        currentOrder?.store?.id === currentUser?.storeId
    const ownerDeliver =
        (currentUser?.role === 'STORE_OWNER' ||
            currentUser?.role === 'STORE_SALES' ||
            currentUser?.role === 'DELIVERY') &&
        currentOrder?.store?.id === currentUser?.storeId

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

    if (!currentOrder) {
        return (
            <div className="mx-auto flex max-w-md flex-col items-center gap-3 py-24 text-center">
                <div className="flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                    <Package className="size-6" />
                </div>
                <h1 className="text-lg font-semibold">Pedido não encontrado</h1>
                <p className="text-sm text-muted-foreground">
                    O pedido que procura não existe ou já não está disponível.
                </p>
                <Button
                    type="button"
                    variant="outline"
                    onClick={handleBack}
                    title={fallbackLabel}
                >
                    <ArrowLeft className="size-4" />
                    {fallbackLabel}
                </Button>
            </div>
        )
    }

    const order = currentOrder
    const items = order.items ?? []
    const units = items.reduce((acc, item) => acc + item.quantity, 0)
    const subtotal = order.total - (order.deliveryFee || 0)
    const statusMeta = ORDER_STATUS_META[order.status]
    const customerPhone = order.customer?.user?.telefone || order.customer?.telefone
    const customerAddress = order.customer?.user?.address || order.customer?.address
    const deliveryManName = order.delivery?.deliveryMan?.name
    const shortId = order.id.slice(-8)
    const review = order.reviews?.[0]

    const contactName = ownerDeliver ? order.customer?.name : order.store?.name
    const contactPhone = ownerDeliver ? customerPhone : order.store?.telefone

    const canManageDelivery = ownerDeliver && !!deliveryManName
    const canMarkDelivered = order.status === 'EM_ENTREGA' && owner
    const canMarkOnRoute = order.status !== 'ENTREGUE' && order.status !== 'EM_ENTREGA'
    const canCancel = order.status !== 'ENTREGUE' && order.status !== 'CANCELADA' && owner
    const hasManagementActions =
        canManageDelivery && (canMarkDelivered || canMarkOnRoute || canCancel)

    const canComment =
        !canManageDelivery &&
        order.status === 'ENTREGUE' &&
        !order.reviews?.length

    const handleCopy = async () => {
        setCopied(true)
        await copyObjectPretty({
            Cliente: order.customer?.name,
            telefone: customerPhone,
            Produtos: items.map(
                (item) => `${item.quantity} - ${item.name || item.product?.name}`
            ),
            Local: order.deliveryAddress,
            Horário: formatDate(order.delivery?.startedAt || order.createdAt),
            Total: formatCurrency(order.total),
        })
        window.setTimeout(() => setCopied(false), 1800)
    }

    const statusPill = (
        <span
            className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1',
                statusMeta.soft
            )}
        >
            <span className={cn('size-1.5 rounded-full', statusMeta.dot)} />
            {statusMeta.label}
        </span>
    )

    return (
        <div className={cn('mx-auto max-w-5xl space-y-6', open && 'blur-xs')}>
            <PageHeader
                icon={Package}
                eyebrow="Encomenda"
                title={`Pedido #${shortId}`}
                description={
                    <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
                        <span className="inline-flex items-center gap-1.5">
                            <Clock className="size-3.5" />
                            {formatDate(order.createdAt)}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <ShoppingBag className="size-3.5" />
                            {units} {units === 1 ? 'unidade' : 'unidades'} ·{' '}
                            {items.length} {items.length === 1 ? 'item' : 'itens'}
                        </span>
                    </span>
                }
                badge={statusPill}
                actions={
                    <>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleCopy}
                            aria-label="Copiar resumo do pedido"
                        >
                            {copied ? (
                                <CheckCircle className="size-4" />
                            ) : (
                                <Copy className="size-4" />
                            )}
                            {copied ? 'Copiado' : 'Copiar resumo'}
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={handleBack}
                            title={fallbackLabel}
                        >
                            <ArrowLeft className="size-4" />
                            Voltar
                        </Button>
                    </>
                }
            />

            <div className="grid gap-4 lg:grid-cols-3">
                <div className="space-y-4 lg:col-span-2">
                    {/* Itens */}
                    <SectionCard
                        title="Itens do pedido"
                        description={`${items.length} ${
                            items.length === 1 ? 'produto' : 'produtos'
                        } · ${units} ${units === 1 ? 'unidade' : 'unidades'}`}
                        icon={Package}
                        flush
                    >
                        {items.length === 0 ? (
                            <p className="px-5 py-8 text-center text-sm text-muted-foreground">
                                Sem itens registados neste pedido.
                            </p>
                        ) : (
                            <ul className="divide-y divide-border/70">
                                {items.map((item) => (
                                    <li
                                        key={item.id}
                                        className="flex items-center justify-between gap-3 px-5 py-3.5"
                                    >
                                        <div className="flex min-w-0 items-center gap-3">
                                            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-xs font-semibold tabular-nums text-primary ring-1 ring-primary/10">
                                                {item.quantity}×
                                            </span>
                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-medium">
                                                    {item.name ||
                                                        item.product?.name ||
                                                        'Produto'}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {formatCurrency(item.price)} / unidade
                                                </p>
                                            </div>
                                        </div>
                                        <p className="shrink-0 text-sm font-semibold tabular-nums">
                                            {formatCurrency(item.price * item.quantity)}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        )}
                        <div className="flex items-center justify-between border-t bg-muted/20 px-5 py-3">
                            <span className="text-xs font-medium text-muted-foreground">
                                Subtotal dos itens
                            </span>
                            <span className="text-sm font-semibold tabular-nums">
                                {formatCurrency(subtotal)}
                            </span>
                        </div>
                    </SectionCard>

                    {/* Resumo (colapsável) */}
                    <SectionCard
                        title="Resumo"
                        description="Valores e logística do pedido"
                        icon={Receipt}
                        bodyClassName="p-0"
                        actions={
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setShowSummary((value) => !value)}
                                aria-expanded={showSummary}
                                aria-controls="order-summary"
                            >
                                {showSummary ? (
                                    <EyeOff className="size-4" />
                                ) : (
                                    <Eye className="size-4" />
                                )}
                                {showSummary ? 'Ocultar resumo' : 'Mostrar resumo'}
                            </Button>
                        }
                    >
                        <AnimatePresence initial={false} mode="wait">
                            {showSummary ? (
                                <motion.div
                                    id="order-summary"
                                    key="summary"
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2, ease: 'easeInOut' }}
                                    className="overflow-hidden"
                                >
                                    <div className="space-y-3 p-5 text-sm">
                                        {order.deliveryAddress ? (
                                            <div className="flex items-start gap-2">
                                                <MapPin className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                                                <div>
                                                    <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                                                        Local de{' '}
                                                        {ownerDeliver
                                                            ? 'entrega'
                                                            : 'recebimento'}
                                                    </p>
                                                    <p className="mt-0.5 font-medium">
                                                        {order.deliveryAddress}
                                                    </p>
                                                </div>
                                            </div>
                                        ) : null}

                                        {deliveryManName &&
                                        currentUser?.role !== 'DELIVERY' ? (
                                            <div className="flex items-start gap-2">
                                                <Truck className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                                                <div>
                                                    <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                                                        Entregador
                                                    </p>
                                                    <p className="mt-0.5 font-medium">
                                                        {deliveryManName}
                                                    </p>
                                                </div>
                                            </div>
                                        ) : null}

                                        <Separator />

                                        <div className="space-y-1.5">
                                            <div className="flex items-center justify-between">
                                                <span className="text-muted-foreground">
                                                    Subtotal
                                                </span>
                                                <span className="tabular-nums">
                                                    {formatCurrency(subtotal)}
                                                </span>
                                            </div>
                                            {order.deliveryFee ? (
                                                <div className="flex items-center justify-between">
                                                    <span className="text-muted-foreground">
                                                        Taxa de entrega
                                                    </span>
                                                    <span className="tabular-nums">
                                                        {formatCurrency(order.deliveryFee)}
                                                    </span>
                                                </div>
                                            ) : null}
                                            <div className="flex items-center justify-between border-t pt-2 text-base font-semibold">
                                                <span>Total</span>
                                                <span className="tabular-nums">
                                                    {formatCurrency(order.total)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.p
                                    key="hidden"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="px-5 py-4 text-xs text-muted-foreground"
                                >
                                    Resumo ocultado. Use “Mostrar resumo” para voltar a
                                    ver os valores.
                                </motion.p>
                            )}
                        </AnimatePresence>
                    </SectionCard>
                </div>

                <div className="space-y-4">
                    {/* Cliente / Loja */}
                    <SectionCard
                        title={ownerDeliver ? 'Cliente' : 'Loja'}
                        icon={ownerDeliver ? User : Store}
                    >
                        <div className="space-y-3 text-sm">
                            <p className="font-medium">
                                {contactName || (ownerDeliver ? 'Cliente não informado' : 'Loja')}
                            </p>

                            {contactPhone ? (
                                <p className="flex items-center gap-2 text-muted-foreground">
                                    <PhoneCall className="size-3.5 shrink-0" />
                                    {contactPhone}
                                </p>
                            ) : null}

                            {ownerDeliver && customerAddress ? (
                                <p className="flex items-start gap-2 text-muted-foreground">
                                    <MapPin className="mt-0.5 size-3.5 shrink-0" />
                                    <span>{customerAddress}</span>
                                </p>
                            ) : null}

                            {contactPhone && order.status !== 'CANCELADA' ? (
                                <Button variant="secondary" className="w-full" asChild>
                                    <a href={`tel:${contactPhone}`}>
                                        <PhoneCall className="size-4" />
                                        Contactar {contactName}
                                    </a>
                                </Button>
                            ) : null}
                        </div>
                    </SectionCard>

                    {/* Entrega */}
                    <SectionCard title="Entrega" icon={Truck}>
                        <div className="space-y-2.5 text-sm">
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-muted-foreground">Estado</span>
                                {statusPill}
                            </div>

                            {deliveryManName ? (
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-muted-foreground">
                                        Entregador
                                    </span>
                                    <span className="font-medium">{deliveryManName}</span>
                                </div>
                            ) : null}

                            {order.delivery?.startedAt ? (
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-muted-foreground">Início</span>
                                    <span className="font-medium">
                                        {formatDate(order.delivery.startedAt)}
                                    </span>
                                </div>
                            ) : null}

                            {order.delivery?.completedAt ? (
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-muted-foreground">
                                        Concluído
                                    </span>
                                    <span className="font-medium">
                                        {formatDate(order.delivery.completedAt)}
                                    </span>
                                </div>
                            ) : null}

                            {owner && !deliveryManName ? (
                                <Button
                                    variant="outline"
                                    className="w-full"
                                    onClick={(event) => {
                                        event.stopPropagation()
                                        event.preventDefault()
                                        openDeliveryAssignment(order)
                                    }}
                                >
                                    <Truck className="size-4" />
                                    Atribuir entregador
                                </Button>
                            ) : null}
                        </div>
                    </SectionCard>

                    {/* Ações de gestão */}
                    {hasManagementActions ? (
                        <SectionCard title="Ações" icon={Settings2}>
                            <div className="flex flex-col gap-2">
                                {canMarkDelivered ? (
                                    <FreelaAviso
                                        Icon={CheckCircle}
                                        textButton="Entregue"
                                        tyColor="success"
                                        titulo="Finalizar Pedido"
                                        open={open}
                                        setOpen={setOpen}
                                        isCancel
                                        isContinuar
                                        continuar={() => finish(order.id)}
                                        descricao={
                                            <div className="my-5 mx-auto">
                                                <p>
                                                    Tem certeza que pretende marcar o Pedido
                                                    como finalizado?
                                                </p>
                                            </div>
                                        }
                                    />
                                ) : null}

                                {canMarkOnRoute ? (
                                    <FreelaAviso
                                        Icon={Truck}
                                        key="emRota"
                                        textButton="Em Rota"
                                        tyColor="rota"
                                        isCancel
                                        isContinuar
                                        continuar={() => emEntrega(order.id)}
                                        titulo="Marca Em Rota"
                                        descricao={
                                            <div className="my-5 mx-auto">
                                                <p>
                                                    Tem certeza que pretende marcar o Pedido
                                                    em Rota?
                                                </p>
                                            </div>
                                        }
                                    />
                                ) : null}

                                {canCancel ? (
                                    <FreelaAviso
                                        Icon={Trash2}
                                        key="cancel"
                                        textButton="Cancelar Pedido"
                                        type="destructive"
                                        isCancel
                                        isContinuar
                                        continuar={() => cancel(order.id)}
                                        titulo="Marca Cancelada"
                                        descricao={
                                            <div className="my-5 mx-auto">
                                                <p>
                                                    Tem certeza que pretende Cancelar o
                                                    Pedido?
                                                </p>
                                            </div>
                                        }
                                    />
                                ) : null}
                            </div>
                        </SectionCard>
                    ) : null}

                    {/* Avaliação do cliente */}
                    {canComment ? (
                        <SectionCard title="Avaliação" icon={Star}>
                            <p className="text-sm text-muted-foreground">
                                Partilhe a sua experiência com este pedido.
                            </p>
                            <Button
                                className="mt-3 w-full"
                                onClick={(event) => {
                                    event.stopPropagation()
                                    event.preventDefault()
                                    setOpenComment(true)
                                }}
                            >
                                <MessageSquare className="size-4" />
                                Enviar comentário
                            </Button>
                        </SectionCard>
                    ) : null}
                </div>
            </div>

            {/* Avaliação registada */}
            {review ? (
                <SectionCard title="Avaliação do cliente" icon={Star}>
                    <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-medium">
                                {review.userName}
                            </span>
                            <span className="flex items-center gap-0.5">
                                {[...Array(review.rating)].map((_, index) => (
                                    <Star
                                        key={index}
                                        className="size-3.5 text-amber-400"
                                        fill="#ffb900"
                                    />
                                ))}
                            </span>
                            <span className="text-xs text-muted-foreground">
                                {review.rating}/5
                            </span>
                        </div>
                        <Separator />
                        <p className="text-sm leading-relaxed text-muted-foreground">
                            {review.comment}
                        </p>
                    </div>
                </SectionCard>
            ) : null}

            {/* Timeline de eventos */}
            <EventeTimeLine atividades={order.orderHistories || []} />

            <OrderModal onClose={() => closeModal()} />
            <TransactionsModal />
            <ModalBluer
                title="Avaliação de Atendimento"
                Icon={MessageCircleMore}
                open={openComment}
                onChange={setOpenComment}
                position="end"
                size="large"
                corpo={
                    <div className="flex">
                        <ComentForm
                            userId={currentUser?.id || ''}
                            userName={currentUser?.name || ''}
                            productId={items[0]?.productId || ''}
                            orderId={order.id}
                        />
                    </div>
                }
            />
        </div>
    )
}
