'use client'

import { LogoLoading } from "@/components/layout"
import Topbar from "@/components/layout/dropButton"
import StoreTopbar from "@/components/layout/OnUse/StoredropButton"

export default function DashboardLayout({ children, }: { children: React.ReactNode }) {

    if (false) return <LogoLoading />
    return (
        <main>
            {/* <Sidebar role={currentUser?.role || ''} /> */}


            {/* Drop dawn Menu fixed right */}
            <StoreTopbar />

            {children}
        </main>
    )
}