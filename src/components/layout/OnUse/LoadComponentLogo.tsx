'use client'

import { KShopLogo } from "@/components/brand/kshop-logo"
import { useStore } from "@/store"
import { useEffect } from "react"


export const LogoLoading: React.FC = () => {
  const { setTenant } = useStore()

  useEffect(() => {
    setTenant()
  }, [setTenant])


  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-background">
      <div aria-hidden className="brand-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_40%,black_20%,transparent_100%)]" />
      <div aria-hidden className="pointer-events-none absolute -top-32 left-1/2 size-[34rem] -translate-x-1/2 rounded-full bg-sky-500/25 blur-[120px] dark:bg-sky-500/20" />

      <div className="relative flex flex-col items-center gap-5">
        <KShopLogo variant="auto" className="animate-pulse" />
        <span className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <span className="size-1.5 animate-ping rounded-full bg-sky-500" />
          A preparar o seu painel…
        </span>
      </div>
    </div>
  )
}
