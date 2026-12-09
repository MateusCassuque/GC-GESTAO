'use client'
import { useUserStore } from "@/store"
import { RotateCw } from "lucide-react"

export const ReloadButton: React.FC = () => {
    const { authenticateUser, reloading } = useUserStore()

    return (
        <button
            aria-label="Actualizar dados"
            disabled={reloading}
            onClick={() => { authenticateUser(true) }}
            className="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-ring/50 focus-visible:ring-[3px]"
        >
            <RotateCw className={`size-[18px] ${reloading ? 'animate-spin' : ''}`} />
        </button>
    )
}
