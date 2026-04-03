import { create } from 'zustand'
import axios from 'axios'
import { IDespesas, IFinanceAccount, ITransaction } from '@/types';
import { toast } from 'sonner';
import { getDailyTransactionsChartPremium, PeriodRevenue } from '@/db/kpi/financial-kpi.actions';
import { AccountType } from '@prisma/client';
import { useUserStore } from './userStore';


interface FinanceState {
    ledger: ITransaction[]
    despesas: IDespesas[]

    contas: IFinanceAccount[]

    KPI?: {
        totalEntradasPendentes: number
        totalDespesas: number
        totalEntradas: number
        totalSaidas: number
        margem: number

        expensesChart: {
            category: string,
            value: number,
            quantity: number,
        }[]

        balance: number
        caixa: number

        Ledge: ITransaction[]
        despesas: IDespesas[]
        CMV: ITransaction[]
        dataLine: { date: string, entrada: number, saida: number, pendente: number }[]

        revenue: {
            value: number
            growth: number
        }
        revenueList: {
            last7Days: PeriodRevenue
            last30Days: PeriodRevenue
            last3Months: PeriodRevenue
            last12Months: PeriodRevenue
        }
    },

    PandingKPI?: {
        balance: number,
        totalEntradas: number,
        totalSaidas: number,
        lucro: number,
        margem: number
    },

    loading: boolean
    isSaving: boolean

    chart?: {
        labels: string[];
        datasets: {
            name: string;
            data: number[];
            stroke: string;
            fill: string;
        }[];
    }


    fetchLedger: (storeId: string) => Promise<void>
    getGrafic: (storeId: string) => Promise<void>
    fetchKPI: (storeId: string) => Promise<void>
    fetchContas: (storeId: string) => Promise<void>

    createExpense: (storeId: string, amount: number, category: string, note?: string, accountId?: string) => Promise<void | string>
    createAccount: (storeId: string, name: string, bankName: string, type: AccountType, accountNo: string,) => Promise<void | string>

    aproveTransaction: (storeId: string, transactionId: string, accountId?: string) => Promise<void | string>
    transferTo: (amount: number, note: string, accountId?: string, accountIdPara?: string) => Promise<void | string>
    createTransaction: (storeId: string, amount: number, note: string, accountId?: string,) => Promise<void | string>
}

export const useFinance = create<FinanceState>((set, get) => ({
    ledger: [],
    despesas: [],
    contas: [],
    loading: false,
    isSaving: false,

    fetchLedger: async (storeId) => {
        set({ loading: true })
        try {
            const params = new URLSearchParams(storeId)
            const res = await axios.get(`/api/finance?${params}`)
            if (res.data.success) {
                set({ ledger: res.data.data })
                return
            }

            toast.error(res.data.error)
        } finally { set({ loading: false }) }
    },

    fetchKPI: async (storeId) => {
        set({ loading: true })
        try {
            const params = new URLSearchParams({ storeId })
            const res = await axios.get(`/api/finance/kpi?${params}`)

            if (res.data.success) {
                set({ KPI: res.data.data, ledger: res.data.data.Ledge, despesas: res.data.data.despesas })
                return
            }
            toast.error(res.data.error)
        } finally { set({ loading: false }) }
    },

    fetchContas: async (storeId) => {
        set({ loading: true })
        try {
            const params = new URLSearchParams({ storeId })
            const res = await axios.get(`/api/finance/accounts?${params}`)

            if (res.data.success) {
                set({ contas: res.data.data })
                return
            }
            toast.error(res.data.error)
        } finally { set({ loading: false }) }
    },

    getGrafic: async (storeId) => {
        // set({ loading: true })
        try {
            const res = await getDailyTransactionsChartPremium(storeId)

            if (res) {
                set({ chart: res })
                return
            }
        } finally { set({ loading: false }) }
    },


    createExpense: async (storeId, amount, category, note, accountId) => {
        set({ isSaving: true })
        try {
            const res = await axios.post('/api/expenses', { storeId, amount, category, note, accountId })
            if (res.data.success) {
                set(state => ({ despesas: [...state.despesas, res.data.data] }))
                const { fetchKPI } = get()
                await fetchKPI(storeId)
                toast.success('Despesa realizada com sucesso ✅')
                return 'ok'
            } else {
                toast.error(res.data.error)
                // toast.error('Erro ao realizar Despesa')
                return
            }
        } finally { set({ isSaving: false }) }
    },

    createAccount: async (storeId, name, bankName, type, accountNo,) => {
        set({ isSaving: true })
        try {
            const res = await axios.post('/api/finance/accounts', { storeId, name, bankName, type, accountNo })
            if (res.data.success) {
                set(state => ({ contas: [...state.contas, res.data.data] }))
                const { fetchContas } = get()
                await fetchContas(storeId)
                toast.success('conta registrada com sucesso ✅')
                return 'ok'
            } else {
                toast.error('Erro ao realizar fazer registra')
                return
            }
        } finally { set({ isSaving: false }) }
    },

    aproveTransaction: async (storeId, transactionId, accountId) => {
        set({ isSaving: true })
        try {
            const res = await axios.post('/api/finance/panding', { storeId, transactionId, accountId })
            if (res.data.success) {
                const { authenticateUser } = useUserStore.getState()
                await authenticateUser(true)
                toast.success('Pagamento realizado com sucesso ✅')
                return 'ok'
            } else {
                toast.error(res.data.error)
                // toast.error('Erro ao realizar operação')
                return
            }
        } finally { set({ isSaving: false }) }
    },

    transferTo: async (amount, note, accountId, accountIdPara) => {
        set({ isSaving: true })
        try {
            const res = await axios.patch(`/api/finance/accounts/${accountId}`, { accountIdPara, amount, note })
            if (res.data.success) {
                const { authenticateUser } = useUserStore.getState()
                await authenticateUser(true)
                toast.success('Transferência realizada com sucesso ✅')
                return 'ok'
            } else {
                toast.error(res.data.error)
                return
            }
        } finally { set({ isSaving: false }) }
    },

    createTransaction: async (storeId, amount, note, accountId,) => {
        set({ isSaving: true })
        try {
            const res = await axios.post(`/api/finance`, { storeId, amount, note, accountId })
            if (res.data.success) {
                const { authenticateUser } = useUserStore.getState()
                await authenticateUser(true)
                toast.success('Transação realizada com sucesso ✅')
                return 'ok'
            } else {
                toast.error(res.data.error)
                // toast.error('Erro ao realizar operação')
                return
            }
        } finally { set({ isSaving: false }) }
    }

}))