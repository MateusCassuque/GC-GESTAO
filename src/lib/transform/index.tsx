import { formatCurrency, formatDate } from "../utils"

export function transformOrders(orders: any[]) {
    return orders.map(or => ({
        ID: `${or.id}`.substring(0, 8),
        Cliente: or.customer.name || '-',
        telefone: or.customer?.user?.telefone,
        Produtos: or.items.map((e: any) => { return `${e.quantity} - ${e.product?.name}` }),
        Horário: formatDate(or.delivery?.startedAt || '-'),
        Local: or.deliveryAddress || '-',
        Total: or.total,
    }))
}


export function transformProducts(products: any[]) {
    return products.map(p => ({
        ID: `${p.id}`.substring(0, 8),
        Nome: p.name,
        Preço: p.price,
        quantidade: p.stock,
        Categoria: p.category?.name || '-',
        CriadoEm: new Date(p.createdAt).toLocaleDateString()
    }))
}

export function transformTransactions(transactions: any[]) {
    return transactions.map(tx => ({
        Data: formatDate(tx.createdAt),
        Valor: tx.amount,
        Categória: tx.category,
        Tipo: tx.type,
        Status: tx.status || '-',
        Descrição: tx.description
    }))
}