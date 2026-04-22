import { AvaliacaoBase, IAvaliacao } from "@/types"
import axios from "axios"
import { toast } from "sonner"
import { create } from "zustand"

interface useAvaliacaoType {
    avaliacoes: IAvaliacao[]
    loading: boolean
    notaTotal: number
    addAvaliacao: (avaliacaoData: AvaliacaoBase) => Promise<void | string>
    setMyAvaliacao: (reviews: IAvaliacao[]) => Promise<void>
}

export const useAvaliacao = create<useAvaliacaoType>((set) => ({
    avaliacoes: [],
    loading: false,
    notaTotal: 0,

    addAvaliacao: async (avaliacaoData) => {
        try {
            set({ loading: true })
            const res = await axios.post(`/api/orders/review`, { ...avaliacaoData })

            if (res.data.success) {
                toast.success('Avaliação enviada com sucesso!', { position: 'top-center' })
                return res.data.data.id
            }

            toast.error(res.data.error, { position: 'top-center' })
        } catch (error) {
            toast.error('Avaliação não registrada, tenta novamente!', { position: 'top-center' })
            return
        } finally {
            set({ loading: false })
        }
    },

    setMyAvaliacao: async (reviews) => {
        set({ avaliacoes: reviews })
    },
}))