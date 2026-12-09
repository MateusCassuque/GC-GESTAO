'use client'

import { OrderModal } from "@/app/(dashboard)/orders/components/OrderModal/OrderModal"
import StoreTopbar from "@/components/layout/OnUse/StoredropButton"

export default function DashboardLayout({ children, }: { children: React.ReactNode }) {

    return (
        <main className="min-h-screen bg-background text-foreground">
            <StoreTopbar />
            {children}
            <OrderModal />
        </main>
    )
}