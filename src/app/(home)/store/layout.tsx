'use client'

import { OrderModal } from "@/app/(dashboard)/orders/components/OrderModal/OrderModal"
import StoreTopbar from "@/components/layout/OnUse/StoredropButton"

export default function StoreLayout({ children }: { children: React.ReactNode }) {
    return (
        <main className="flex min-h-screen flex-col bg-background text-foreground">
            <StoreTopbar />
            <div className="flex-1">{children}</div>

            <footer className="border-t border-border/70 bg-background py-6">
                <div className="container mx-auto flex flex-col items-center justify-between gap-2 px-4 text-center text-xs text-muted-foreground sm:flex-row sm:text-left">
                    <p>
                        Vitrine online alojada na{' '}
                        <span className="font-semibold text-foreground/80">KShop</span>
                    </p>
                    <p>© {new Date().getFullYear()} KShop · Kodeza Lda</p>
                </div>
            </footer>

            <OrderModal />
        </main>
    )
}
