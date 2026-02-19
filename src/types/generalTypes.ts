// types/order.ts
import { 
  OrderStatus, 
  TransactionType, 
  TransactionCategory,
  DeliveryStatus,
  UserRole,
  UserStatus,
  ExpenseCategory,
  PaymentMethod,
  CreditType
} from '@prisma/client'

// ==================== ENUMS (Re-exportados para facilitar) ====================
export {
  OrderStatus,
  TransactionType,
  TransactionCategory,
  DeliveryStatus,
  UserRole,
  UserStatus,
  ExpenseCategory,
  PaymentMethod,
  CreditType
}

// ==================== TIPOS BASE DO PRISMA ====================
export interface PrismaUser {
  id: string
  name: string
  email: string
  password?: string | null
  emailVerified?: Date | null
  image?: string | null
  role: UserRole
  status: UserStatus
  storeId?: string | null
  createdAt: Date
  updatedAt: Date
}

export interface PrismaCustomer {
  id: string
  name: string
  fone?: string | null
  address?: string | null
  storeId: string
  userid?: string | null
  createdAt: Date
  updatedAt: Date
}

export interface PrismaStore {
  id: string
  name: string
  description?: string | null
  isActive: boolean
  createdAt: Date
}

export interface PrismaProduct {
  id: string
  name: string
  price: number
  stock: number
  isActive: boolean
  storeId: string
  categoryId?: string | null
  createdAt: Date
}

export interface PrismaProductCategory {
  id: string
  storeId: string
  name: string
  isActive: boolean
  createdAt: Date
}

export interface PrismaOrder {
  id: string
  storeId: string
  customerId: string
  status: OrderStatus
  total: number
  createdAt: Date
}

export interface PrismaOrderItem {
  id: string
  orderId: string
  productId: string
  quantity: number
  price: number
}

export interface PrismaDelivery {
  id: string
  orderId: string
  deliveryManId: string
  status: DeliveryStatus
  createdAt: Date
  updatedAt: Date
}

export interface PrismaDeliveryMan {
  id: string
  fone?: string | null
  address?: string | null
  docType?: string | null
  docNumber?: string | null
  userid: string
  storeId?: string | null
  createdAt: Date
  updatedAt: Date
}

export interface PrismaTransaction {
  id: string
  storeId: string
  type: TransactionType
  category: TransactionCategory
  amount: number
  description?: string | null
  orderId?: string | null
  createdAt: Date
}

export interface PrismaBalance {
  id: string
  storeId: string
  amount: number
  updatedAt: Date
}

export interface PrismaExpense {
  id: string
  storeId: string
  category: ExpenseCategory
  amount: number
  note?: string | null
  createdAt: Date
}

export interface PrismaNotification {
  id: string
  title?: string | null
  link?: string | null
  message: string
  read: boolean
  storeId?: string | null
  userid?: string | null
  customersid?: string | null
  createdAt: Date
}

export interface PrismaStockHistory {
  id: string
  productId: string
  quantity: number
  type: string // 'OUT' | 'IN'
  reason: string // 'ORDER_CREATE' | 'ORDER_CANCEL' | 'ORDER_EDIT'
  orderId?: string | null
  createdAt: Date
}

export interface PrismaAccount {
  id: string
  userId: string
  type: string
  provider: string
  providerAccountId: string
  refresh_token?: string | null
  access_token?: string | null
  expires_at?: number | null
  token_type?: string | null
  scope?: string | null
  id_token?: string | null
  session_state?: string | null
}

export interface PrismaSession {
  id: string
  sessionToken: string
  userId: string
  expires: Date
}

export interface PrismaVerificationToken {
  identifier: string
  token: string
  expires: Date
}

// ==================== TIPOS COMPOSTOS (COM RELACIONAMENTOS) ====================

// Usuário com relacionamentos
export interface UserWithRelations extends PrismaUser {
  store?: PrismaStore | null
  customer?: PrismaCustomer | null
  deliveryMans?: PrismaDeliveryMan[]
  accounts?: PrismaAccount[]
  sessions?: PrismaSession[]
  notifications?: PrismaNotification[]
}

// Cliente com relacionamentos
export interface CustomerWithRelations extends PrismaCustomer {
  store: PrismaStore
  user?: PrismaUser | null
  orders?: OrderWithRelations[]
  notifications?: PrismaNotification[]
}

// Produto com relacionamentos
export interface ProductWithRelations extends PrismaProduct {
  store: PrismaStore
  category?: PrismaProductCategory | null
  orderItems?: OrderItemWithRelations[]
  stockHistories?: PrismaStockHistory[]
}

// Item do pedido com relacionamentos
export interface OrderItemWithRelations extends PrismaOrderItem {
  order: PrismaOrder
  product: ProductWithRelations
}

// Pedido com relacionamentos completos
export interface OrderWithRelations extends PrismaOrder {
  store: PrismaStore
  customer: CustomerWithRelations
  items: OrderItemWithRelations[]
  delivery?: PrismaDelivery | null
  transactions?: PrismaTransaction[]
}

// Entrega com relacionamentos
export interface DeliveryWithRelations extends PrismaDelivery {
  order: PrismaOrder
  deliveryMan: DeliveryManWithRelations
}

// Entregador com relacionamentos
export interface DeliveryManWithRelations extends PrismaDeliveryMan {
  user: PrismaUser
  store?: PrismaStore | null
  deliveries?: DeliveryWithRelations[]
}

// Transação com relacionamentos
export interface TransactionWithRelations extends PrismaTransaction {
  store: PrismaStore
  order?: PrismaOrder | null
}

// Saldo com relacionamentos
export interface BalanceWithRelations extends PrismaBalance {
  store: PrismaStore
}

// Despesa com relacionamentos
export interface ExpenseWithRelations extends PrismaExpense {
  store: PrismaStore
}

// Notificação com relacionamentos
export interface NotificationWithRelations extends PrismaNotification {
  user?: PrismaUser | null
  store?: PrismaStore | null
  customers?: PrismaCustomer | null
}

// Histórico de estoque com relacionamentos
export interface StockHistoryWithRelations extends PrismaStockHistory {
  product: PrismaProduct
}

// ==================== TIPOS PARA O DOMÍNIO DE PEDIDOS ====================

// Item do pedido (para uso na store)
export interface OrderItem {
  id?: string
  productId: string
  productName?: string
  quantity: number
  price: number
  subtotal?: number
}

// Pedido (para uso na store)
export interface Order {
  id: string
  storeId: string
  customerId: string
  customerName?: string
  customerPhone?: string
  customerAddress?: string
  status: OrderStatus
  total: number
  items: OrderItem[]
  createdAt: Date | string
  updatedAt?: Date | string
  delivery?: {
    id: string
    status: DeliveryStatus
    deliveryManId?: string
    deliveryManName?: string
  } | null
  transactions?: Array<{
    id: string
    type: TransactionType
    amount: number
  }>
}

// ==================== TIPOS PARA REQUISIÇÕES/RESPOSTAS ====================

// Filtros para listagem de pedidos
export interface OrderFilters {
  page?: number
  pageSize?: number
  storeId?: string
  customerId?: string
  status?: OrderStatus
  search?: string
  startDate?: Date | string
  endDate?: Date | string
  minTotal?: number
  maxTotal?: number
  hasDelivery?: boolean
}

// Input para criar pedido
export interface CreateOrderInput {
  storeId: string
  customerId: string
  items: Array<{
    productId: string
    quantity: number
    price: number
  }>
  status?: OrderStatus
}

// Input para atualizar pedido
export interface UpdateOrderInput {
  id: string
  customerId?: string
  status?: OrderStatus
  items?: Array<{
    productId: string
    quantity: number
    price: number
  }>
}

// Input para atualizar status
export interface UpdateOrderStatusInput {
  id: string
  status: OrderStatus
}

// Resposta padrão da API
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  details?: any
  message?: string
}

// Resposta para listagem de pedidos
export interface OrdersResponse extends ApiResponse<Order[]> {
  pagination: {
    page: number
    pageSize: number
    total: number
    totalPages: number
  }
}

// Resposta para um único pedido
export interface OrderResponse extends ApiResponse<Order> {}

// Resposta para clientes
export interface CustomersResponse extends ApiResponse<Array<{
  id: string
  name: string
  fone?: string | null
  address?: string | null
  totalOrders?: number
}>> {}

// Resposta para produtos
export interface ProductsResponse extends ApiResponse<Array<{
  id: string
  name: string
  price: number
  stock: number
  category?: string
}>> {}

// ==================== TIPOS PARA ESTATÍSTICAS ====================

// Estatísticas de pedidos
export interface OrderStats {
  totalOrders: number
  totalValue: number
  averageValue: number
  statusCounts: Record<OrderStatus, number>
  dailyStats?: Array<{
    date: string
    count: number
    total: number
  }>
  topProducts?: Array<{
    productId: string
    productName: string
    quantity: number
    total: number
  }>
  topCustomers?: Array<{
    customerId: string
    customerName: string
    orderCount: number
    totalSpent: number
  }>
}

// ==================== TIPOS PARA STOCK ====================

// Histórico de estoque (para exibição)
export interface StockHistory {
  id: string
  productId: string
  productName: string
  quantity: number
  type: 'IN' | 'OUT'
  reason: string
  orderId?: string | null
  createdAt: Date | string
}

// ==================== TIPOS PARA NOTIFICAÇÕES ====================

// Notificação (para exibição)
export interface Notification {
  id: string
  title?: string | null
  message: string
  link?: string | null
  read: boolean
  createdAt: Date | string
  type?: 'order' | 'stock' | 'delivery' | 'system'
}

// ==================== TIPOS PARA DELIVERY ====================

// Entrega (para exibição)
export interface Delivery {
  id: string
  orderId: string
  orderNumber?: string
  status: DeliveryStatus
  deliveryManId: string
  deliveryManName?: string
  deliveryManPhone?: string
  customerName?: string
  customerAddress?: string
  createdAt: Date | string
  updatedAt: Date | string
}

// ==================== CONSTANTES ====================

// Mapeamento de status para exibição
export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  [OrderStatus.PENDENTE]: 'Pendente',
  [OrderStatus.CONFIRMADA]: 'Confirmada',
  [OrderStatus.EM_PREPARACAO]: 'Em Preparação',
  [OrderStatus.PRONTA]: 'Pronta',
  [OrderStatus.EM_ENTREGA]: 'Em Entrega',
  [OrderStatus.ENTREGUE]: 'Entregue',
  [OrderStatus.CANCELADA]: 'Cancelada',
}

// Cores para status
export const ORDER_STATUS_COLORS: Record<OrderStatus, string> = {
  [OrderStatus.PENDENTE]: 'yellow',
  [OrderStatus.CONFIRMADA]: 'blue',
  [OrderStatus.EM_PREPARACAO]: 'orange',
  [OrderStatus.PRONTA]: 'green',
  [OrderStatus.EM_ENTREGA]: 'purple',
  [OrderStatus.ENTREGUE]: 'emerald',
  [OrderStatus.CANCELADA]: 'red',
}

// Mapeamento de status de entrega
export const DELIVERY_STATUS_LABELS: Record<DeliveryStatus, string> = {
  [DeliveryStatus.ATRIBUIDA]: 'Atribuída',
  [DeliveryStatus.EM_ENTREGA]: 'Em Entrega',
  [DeliveryStatus.ENTREGUE]: 'Entregue',
}

// Mapeamento de tipos de transação
export const TRANSACTION_TYPE_LABELS: Record<TransactionType, string> = {
  [TransactionType.ENTRADA]: 'Entrada',
  [TransactionType.SAIDA]: 'Saída',
}

// Mapeamento de categorias de transação
export const TRANSACTION_CATEGORY_LABELS: Record<TransactionCategory, string> = {
  [TransactionCategory.VENDA]: 'Venda',
  [TransactionCategory.COMISSAO]: 'Comissão',
  [TransactionCategory.ENTREGA]: 'Entrega',
  [TransactionCategory.DESPESA]: 'Despesa',
  [TransactionCategory.AJUSTE]: 'Ajuste',
}

// ==================== UTILITY TYPES ====================

// Tipo para filtrar campos nulos/undefined
export type NonNullableFields<T> = {
  [P in keyof T]: NonNullable<T[P]>
}

// Tipo para campos opcionais na criação
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>

// Tipo para campos obrigatórios na atualização
export type RequiredExcept<T, K extends keyof T> = Partial<T> & Required<Pick<T, K>>

// Tipo para resposta paginada genérica
export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    pageSize: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrevious: boolean
  }
}