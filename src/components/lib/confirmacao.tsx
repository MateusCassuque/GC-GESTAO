'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
  Mail,
  RotateCw,
  Send,
} from 'lucide-react'

import { KShopLogo } from '@/components/brand/kshop-logo'
import { Button } from '@/components/ui/button'
import { resendVerificationEmail } from '@/db/user/emailVerificationActions'

interface IConfirmaProps {
  perfil?: boolean
  skills?: boolean
  image?: boolean
  email?: string
  sent?: boolean
}

const steps = [
  'Abra o email que enviámos para a sua caixa de entrada.',
  'Clique no botão «Confirmar email» para activar a conta.',
  'Volte aqui e inicie sessão com as suas credenciais.',
]

export default function Confirmacao({
  perfil,
  email,
  sent = true,
}: IConfirmaProps) {
  const [resending, setResending] = useState(false)
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error'
    message: string
  } | null>(null)
  const [cooldown, setCooldown] = useState(0)

  useEffect(() => {
    if (cooldown <= 0) return
    const timer = window.setInterval(() => {
      setCooldown((current) => (current <= 1 ? 0 : current - 1))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [cooldown])

  const handleResend = async () => {
    if (!email || resending || cooldown > 0) return
    setResending(true)
    setFeedback(null)
    try {
      const result = await resendVerificationEmail(email)
      if (result.success) {
        setFeedback({
          type: 'success',
          message:
            result.message ||
            'Email de confirmação reenviado. Verifique a sua caixa de entrada.',
        })
        if (!result.rateLimited && !result.alreadyVerified) {
          setCooldown(60)
        }
      } else {
        setFeedback({
          type: 'error',
          message:
            result.error ||
            'Não foi possível reenviar o email de confirmação. Tente novamente.',
        })
      }
    } catch {
      setFeedback({
        type: 'error',
        message:
          'Não foi possível reenviar o email de confirmação. Tente novamente.',
      })
    } finally {
      setResending(false)
    }
  }

  return (
    <div className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-[#05070f] p-6 text-center text-white sm:p-8">
      <div
        aria-hidden
        className="brand-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_35%,black_20%,transparent_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 size-[34rem] -translate-x-1/2 rounded-full bg-sky-500/20 blur-[120px]"
      />

      <Link href="/" aria-label="KShop — início" className="relative mb-8 inline-flex">
        <KShopLogo />
      </Link>

      <div className="relative w-full max-w-lg rounded-3xl border border-white/10 bg-[#070c19]/85 p-6 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:p-9">
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 18 }}
          className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10"
        >
          {perfil ? (
            <CheckCircle2 className="size-8 text-emerald-400" aria-hidden />
          ) : (
            <Mail className="size-8 text-emerald-400" aria-hidden />
          )}
        </motion.div>

        <h1 className="text-2xl font-semibold tracking-tight sm:text-[1.7rem]">
          {perfil ? 'Perfil actualizado!' : 'Conta criada com sucesso!'}
        </h1>

        {perfil ? (
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
            Obrigado por configurar o seu perfil. Pode continuar a usar a KShop
            normalmente.
          </p>
        ) : (
          <>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
              {email ? (
                <>
                  Enviámos um link de confirmação para{' '}
                  <strong className="font-medium text-slate-200">{email}</strong>.
                  Confirme o email para activar a sua conta.
                </>
              ) : (
                'Enviámos um link de confirmação para o seu email. Confirme o endereço para activar a sua conta.'
              )}
            </p>

            {sent === false ? (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-400/20 bg-amber-400/10 p-3.5 text-left text-xs leading-relaxed text-amber-100"
              >
                <AlertTriangle
                  className="mt-0.5 size-4 shrink-0 text-amber-300"
                  aria-hidden
                />
                <span>
                  Não conseguimos enviar o email automaticamente. Use o botão
                  abaixo para tentar novamente.
                </span>
              </div>
            ) : null}

            <ul className="mt-6 space-y-2.5 text-left">
              {steps.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] px-3.5 py-2.5 text-xs leading-relaxed text-slate-300"
                >
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-sky-400/15 text-[10px] font-semibold text-sky-300">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>

            <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
              Não encontra o email? Verifique a pasta de spam ou lixo electrónico.
            </p>
          </>
        )}

        {feedback ? (
          <p
            role={feedback.type === 'error' ? 'alert' : 'status'}
            className={
              feedback.type === 'success'
                ? 'mt-4 rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-3.5 py-2.5 text-xs leading-relaxed text-emerald-200'
                : 'mt-4 rounded-xl border border-rose-400/20 bg-rose-400/10 px-3.5 py-2.5 text-xs leading-relaxed text-rose-200'
            }
          >
            {feedback.message}
          </p>
        ) : null}

        <div className="mt-7 flex flex-col gap-3">
          <Button
            asChild
            className="h-11 w-full rounded-xl text-sm font-semibold"
          >
            <Link href={perfil ? '/perfil' : '/entrar'}>
              {perfil ? 'Continuar' : 'Ir para o login'}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Button>

          {!perfil && email ? (
            <button
              type="button"
              onClick={handleResend}
              disabled={resending || cooldown > 0}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 text-sm font-medium text-slate-200 transition hover:border-white/20 hover:bg-white/[0.06] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {resending ? (
                <Loader2 className="size-4 animate-spin" aria-hidden />
              ) : cooldown > 0 ? (
                <Check className="size-4 text-emerald-400" aria-hidden />
              ) : (
                <RotateCw className="size-4" aria-hidden />
              )}
              {resending
                ? 'A reenviar email…'
                : cooldown > 0
                  ? `Email enviado · reenviar em ${cooldown}s`
                  : 'Reenviar email de confirmação'}
            </button>
          ) : null}
        </div>

        {!perfil ? (
          <div className="mt-6 flex flex-col items-center gap-2 text-xs text-slate-500">
            <Link
              href="/cadastrar"
              className="inline-flex items-center gap-1.5 font-medium text-slate-400 underline-offset-4 transition hover:text-sky-300 hover:underline"
            >
              <Send className="size-3.5" aria-hidden />
              Usar outro email
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  )
}
