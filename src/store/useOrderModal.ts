import { create } from "zustand"

type Mode = "create" | "edit"

interface OrderModalStore {
    isOpen: boolean
    mode: Mode
    orderId?: string
    open: (mode: Mode, orderId?: string) => void
    close: () => void
}

export const useOrderModal = create<OrderModalStore>((set) => ({
    isOpen: false,
    mode: "create",
    orderId: undefined,
    open: (mode, orderId) =>
        set({
            isOpen: true,
            mode,
            orderId,
        }),
    close: () =>
        set({
            isOpen: false,
            mode: "create",
            orderId: undefined,
        }),
}))