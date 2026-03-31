'use client'

import StoreTopbar from "@/components/layout/OnUse/StoredropButton"

export default function DashboardLayout({ children, }: { children: React.ReactNode }) {

    return (
        <main>
            <StoreTopbar />

            {children}
        </main>
    )
}