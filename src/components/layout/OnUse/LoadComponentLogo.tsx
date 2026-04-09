'use client'

import { useStore } from "@/store"
import Image from "next/image"
import { useEffect } from "react"


export const LogoLoading: React.FC = () => {
  const { tenant, setTenant } = useStore()

  useEffect(() => {
    setTenant()
  }, [setTenant])


  return (
    <div className="min-h-screen w-full overflow-hidden flex items-center justify-center animate-in">
      <Image
        alt={"Logotipo do Freela AO"}
        src={tenant === 'store' || tenant === 'local' ? '/images/tudoAqui.png' : '/placeholder.png'}
        width={200}
        height={200}
        className={`animate-pulse`}
      />
    </div>
  )
}