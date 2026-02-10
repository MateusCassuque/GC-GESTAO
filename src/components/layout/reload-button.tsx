'use client'
import { useUserStore } from "@/store"
import { RotateCw } from "lucide-react"
import { useEffect } from "react"

export const ReloadButton: React.FC = () => {
    const { authenticateUser, reloading } = useUserStore()


    return (
        <div className="flex items-center gap-4">
            <button disabled={reloading} className="p-2 rounded-full bg-card hover:bg-muted/75" onClick={() => { authenticateUser(true) }} > <RotateCw className={`${reloading ? 'animate-spin' : ''} w-5 h-5`} /> </button>
        </div >
    )
}