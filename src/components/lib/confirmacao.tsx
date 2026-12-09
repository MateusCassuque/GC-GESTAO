'use client'

import { CheckCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { KShopLogo } from '@/components/brand/kshop-logo'

interface IConfirmaProps {
  perfil?: boolean
  skills?: boolean
  image?: boolean
}
export default function Confirmacao({ perfil, skills, image }: IConfirmaProps) {
  const route = useRouter()


  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#05070f] p-8 text-center text-white">
      <div aria-hidden className="brand-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_35%,black_20%,transparent_100%)]" />
      <div aria-hidden className="pointer-events-none absolute -top-32 left-1/2 size-[34rem] -translate-x-1/2 rounded-full bg-sky-500/20 blur-[120px]" />

      <KShopLogo className="relative mb-10" />

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="relative mb-6 flex size-20 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-400/10"
      >
        <CheckCircle size={48} className="text-emerald-400" />
      </motion.div>

      <h1 className="relative mb-2 text-3xl font-semibold tracking-tight">
        {perfil ? '🎉 Registo confirmado!' : '🎉 Conta criada com sucesso!'}
      </h1>
      <p className="relative mb-8 max-w-md text-sm leading-relaxed text-slate-400">
        {perfil ?
          `Obrigado por configurar devidamente o teu perfil. Clica em continuar para guardar e seguir 🚀`
          :
          'Obrigado por se juntar à KShop. Em breve receberá novidades por e-mail 🚀'}
      </p>

      {perfil ? (
        <Link
          href="#"
          className="brand-gradient relative inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-[#03101f] shadow-[0_16px_40px_-12px_rgba(34,184,255,0.85)] transition hover:brightness-105"
          onClick={(e) => {
            e.preventDefault()
            // savePerfil()
          }}
        >
          Continuar
        </Link>
      ) : (
        <Link
          href="#"
          className="brand-gradient relative inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-[#03101f] shadow-[0_16px_40px_-12px_rgba(34,184,255,0.85)] transition hover:brightness-105"
          onClick={(e) => {
            e.preventDefault()
            route.replace('/entrar')
          }}
        >
          Entrar na conta
        </Link>
      )}
    </div>
  )
}
