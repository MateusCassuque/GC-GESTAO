import { exportToCSV } from "@/lib/export/csv"
import { exportToExcel } from "@/lib/export/excel"
import { exportToPDF } from "@/lib/export/pdf"
import { transformOrders, transformProducts, transformTransactions } from "@/lib/transform"

export async function handleExport(type: 'csv' | 'excel' | 'pdf', category: 'product' | 'order' | 'transactions', dataSend: any[]) {
    const data = category === 'product' ? transformProducts(dataSend)
        : category === 'order' ? transformOrders(dataSend)
            : transformTransactions(dataSend)

    if (!data.length) return

    switch (type) {
        case 'csv':
            exportToCSV(data, 'produtos.csv')
            break
        case 'excel':
            exportToExcel(data, 'produtos.xlsx')
            break
        case 'pdf':
            exportToPDF(data, 'produtos.pdf')
            break
    }
}