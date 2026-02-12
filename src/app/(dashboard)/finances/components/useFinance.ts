'use client'

import { useState } from 'react'
// import jsPDF from 'jspdf'
// import autoTable from 'jspdf-autotable'

export function useFinance() {
    const [financeData, setFinanceData] = useState<any[]>([
        { id: '1', type: 'entrada', category: 'Salário', description: 'Janeiro', amount: 500000, date: '2026-02-01' },
        { id: '2', type: 'saida', category: 'Aluguel', description: 'Apartamento', amount: 150000, date: '2026-02-03' },
    ])

    const addExpense = (expense: Omit<any, 'id'>) => {
        const newExpense = { ...expense, id: crypto.randomUUID() }
        setFinanceData(prev => [newExpense, ...prev])
    }

    const filterFinance = (filters: { startDate?: string; endDate?: string; category?: string }) => {
        return financeData.filter(item => {
            const afterStart = filters.startDate ? new Date(item.date) >= new Date(filters.startDate) : true
            const beforeEnd = filters.endDate ? new Date(item.date) <= new Date(filters.endDate) : true
            const matchCategory = filters.category ? item.category.toLowerCase().includes(filters.category.toLowerCase()) : true
            return afterStart && beforeEnd && matchCategory
        })
    }

    const exportCSV = (data: any[]) => {
        if (!data.length) return
        const header = ['Data', 'Categoria', 'Descrição', 'Tipo', 'Valor']
        const rows = data.map(d => [d.date, d.category, d.description || '-', d.type, d.amount])
        const csvContent = [header, ...rows].map(e => e.join(',')).join('\n')
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
        const link = document.createElement('a')
        link.href = URL.createObjectURL(blob)
        link.download = `financeiro_${new Date().toISOString().split('T')[0]}.csv`
        link.click()
    }

    // const exportPDF = (data: any[]) => {
    //     if (!data.length) return
    //     const doc = new jsPDF()
    //     doc.setFontSize(16)
    //     doc.text('Relatório Financeiro', 14, 20)
    //     const rows = data.map(d => [d.date, d.category, d.description || '-', d.type, d.amount.toLocaleString()])
    //     autoTable(doc, { head: [['Data', 'Categoria', 'Descrição', 'Tipo', 'Valor']], body: rows, startY: 30 })
    //     doc.save(`financeiro_${new Date().toISOString().split('T')[0]}.pdf`)
    // }

    return { 
        financeData, 
        addExpense, 
        filterFinance, 
        exportCSV, 
        // exportPDF 
    }
}