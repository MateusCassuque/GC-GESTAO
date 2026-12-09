'use client'

import Link from "next/link"
import { Check, Loader2, LogIn, Package, ShieldCheck, UserPlus, Wallet } from "lucide-react"
import CadastroForm from "./form-auth-register"
import { signIn } from "next-auth/react"
import { toast } from "sonner"
import { useEffect, useState } from "react"
import { LoginForm } from "./form-auth-login"
import { useStore } from "@/store"
import { KShopLogo, KShopMark } from "@/components/brand/kshop-logo"

interface IAuthProps {
  login?: boolean
}

export const GoogleLogin = async () => {
  try {
    signIn('google')
  } catch (error) {
    toast.error('Erro ao logar com google')
  }
}

const highlights = [
  { icon: Package, label: 'Encomendas organizadas e sempre sob controlo' },
  { icon: Wallet, label: 'Finanças e pagamentos num só lugar' },
  { icon: ShieldCheck, label: 'Equipa e permissões com total segurança' },
]

export const AuthForm = ({ login }: IAuthProps) => {
  const [pandingLogin, setPandingLogin] = useState(false)

  const handlePanding = (panding: boolean) => {
    setPandingLogin(panding)
  }

  const { setTenant } = useStore()

  useEffect(() => {
    setTenant()
  }, [setTenant])

  return (
    <div className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-[#05070f] px-4 py-8 sm:px-6 lg:py-12">
      {/* atmosfera da marca */}
      <div aria-hidden className="brand-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,black_25%,transparent_100%)]" />
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-sky-500/20 blur-[130px]" />
      <div aria-hidden className="pointer-events-none absolute -right-24 top-1/3 size-72 rounded-full bg-cyan-400/10 blur-[110px]" />
      <div aria-hidden className="pointer-events-none absolute -left-24 bottom-0 size-72 rounded-full bg-orange-500/10 blur-[120px]" />

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-[#070c19]/80 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.95)] backdrop-blur-xl lg:grid-cols-[1.05fr_1fr]">

        {/* Painel de marca */}
        <aside className="relative hidden flex-col justify-between overflow-hidden border-r border-white/[0.06] bg-[radial-gradient(120%_120%_at_0%_0%,rgba(14,165,233,0.16),transparent_55%)] p-9 lg:flex">
          <div aria-hidden className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-sky-400/10 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-orange-500/10 blur-3xl" />

          <div className="relative">
            <Link href="/" aria-label="KShop — início" className="inline-flex w-fit">
              <KShopLogo />
            </Link>

            <p className="mt-10 text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-300">
              Painel de gestão
            </p>
            <h2 className="mt-2 max-w-xs text-[1.75rem] font-semibold leading-tight tracking-tight text-white">
              Tudo o que a sua loja precisa, num só lugar.
            </h2>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
              Encomendas, stock, finanças e entregas — com a clareza que a sua equipa merece.
            </p>
          </div>

          <ul className="relative mt-10 space-y-3.5">
            {highlights.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 text-sm text-slate-300">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-400/20 to-blue-600/10 text-sky-300 ring-1 ring-white/10">
                  <Icon className="size-3.5" />
                </span>
                {label}
              </li>
            ))}
          </ul>

          <p className="relative mt-10 text-[11px] text-slate-500">
            © {new Date().getFullYear()} KShop · Kodeza Lda · Feito em Angola
          </p>
        </aside>

        {/* Formulário */}
        <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
          {/* marca (mobile) */}
          <div className="mb-7 flex items-center gap-3 lg:hidden">
            <span className="flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] p-1.5">
              <KShopMark className="size-8" />
            </span>
            <div>
              <p className="text-sm font-semibold leading-tight text-white">KShop</p>
              <p className="text-[11px] text-slate-500">Painel de gestão</p>
            </div>
          </div>

          {pandingLogin ? (
            <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
              <KShopLogo className="animate-pulse" />
              <p className="flex items-center gap-2 text-sm text-slate-400">
                <Loader2 className="size-4 animate-spin" /> A redireccionar…
              </p>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <h1 className="flex items-center gap-2.5 text-2xl font-semibold tracking-tight text-white">
                  {login
                    ? <><LogIn className="size-6 text-sky-400" /> Bem-vindo de volta</>
                    : <><UserPlus className="size-6 text-sky-400" /> Criar conta</>}
                </h1>
                <p className="mt-1.5 text-sm text-slate-400">
                  {login
                    ? 'Entre para continuar a gerir a sua loja.'
                    : 'Comece a gerir a sua loja em poucos minutos.'}
                </p>
              </div>

              {login ? <LoginForm onPanding={handlePanding} /> : <CadastroForm />}

              <p className="mt-6 text-center text-sm text-slate-400">
                {login ? 'Ainda não tem conta? ' : 'Já tem uma conta? '}
                <Link
                  href={login ? '/cadastrar' : '/entrar'}
                  prefetch={false}
                  className="font-medium text-sky-400 underline-offset-4 hover:underline"
                >
                  {login ? 'Criar conta' : 'Entrar'}
                </Link>
              </p>

              <p className="mt-6 flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                <Check className="size-3 text-emerald-400" />
                Ligação segura e dados protegidos
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
