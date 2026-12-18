'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  MailCheck,
  RotateCw,
} from 'lucide-react'

import { KShopLogo } from '@/components/brand/kshop-logo'
import { Button } from '@/components/ui/button'
import {
  resendVerificationEmail,
  verifyEmailToken,
} from '@/db/user/emailVerificationActions'

interface ConfirmarEmailProps {
  email?: string
  token?: string
}

type Status = 'verifying' | 'success' | 'error'

export default function ConfirmarEmail({
  email = '',
  token = '',
}: ConfirmarEmailProps) {
  const [status, setStatus] = useState<Status>('verifying')
  const [message, setMessage] = useState('A confirmar o seu email…')
  const [resending, setResending] = useState(false)
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error'
    message: string
  } | null>(null)
  const [cooldown, setCooldown] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    if (started.current) return
    started.current = true

    if (!email || !token) {
      setStatus('error')
      setMessage('Link de confirmação inválido ou incompleto.')
      return
    }

    verifyEmailToken(email, token)
      .then((result) => {
        if (result.success) {
          setStatus('success')
          setMessage(
            result.alreadyVerified
              ? 'Este email já tinha sido confirmado. Pode iniciar sessão.'
              : 'A sua conta está confirmada e pronta a usar. Já pode iniciar sessão.'
          )
        } else {
          setStatus('error')
          setMessage(result.error || 'Não foi possível confirmar o email.')
        }
      })
      .catch(() => {
        setStatus('error')
        setMessage('Não foi possível confirmar o email. Tente novamente.')
      })
  }, [email, token])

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
            'Email de confirmação reenviado. Verifique a caixa de entrada.',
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

  const isSuccess = status === 'success'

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

      <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-[#070c19]/85 p-6 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:p-9">
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 18 }}
          className={
            isSuccess
              ? 'mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10'
              : status === 'error'
                ? 'mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl border border-rose-400/20 bg-rose-400/10'
                : 'mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl border border-sky-400/20 bg-sky-400/10'
          }
        >
          {status === 'verifying' ? (
            <Loader2 className="size-8 animate-spin text-sky-300" aria-hidden />
          ) : status === 'success' ? (
            <CheckCircle2 className="size-8 text-emerald-400" aria-hidden />
          ) : (
            <AlertTriangle className="size-8 text-rose-300" aria-hidden />
          )}
        </motion.div>

        <h1 className="text-2xl font-semibold tracking-tight">
          {status === 'verifying'
            ? 'A confirmar email'
            : status === 'success'
              ? 'Email confirmado!'
              : 'Não foi possível confirmar'}
        </h1>

        <p
          role={status === 'error' ? 'alert' : 'status'}
          className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-400"
        >
          {message}
        </p>

        {status === 'error' && email ? (
          <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-slate-400">
            <MailCheck className="size-3.5 text-sky-300" aria-hidden />
            {email}
          </p>
        ) : null}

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
          {status === 'success' ? (
            <Button
              asChild
              className="h-11 w-full rounded-xl text-sm font-semibold"
            >
              <Link href="/entrar">
                Iniciar sessão
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Button>
          ) : null}

          {status === 'error' ? (
            <>
              {email ? (
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={resending || cooldown > 0}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 text-sm font-medium text-slate-200 transition hover:border-white/20 hover:bg-white/[0.06] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {resending ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden />
                  ) : (
                    <RotateCw className="size-4" aria-hidden />
                  )}
                  {resending
                    ? 'A reenviar email…'
                    : cooldown > 0
                      ? `Reenviar em ${cooldown}s`
                      : 'Receber novo link de confirmação'}
                </button>
              ) : null}

              <Button
                asChild
                className="h-11 w-full rounded-xl text-sm font-semibold"
              >
                <Link href="/entrar">
                  Ir para o login
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </Button>
            </>
          ) : null}
        </div>

        {status === 'error' ? (
          <p className="mt-5 text-xs text-slate-500">
            Precisa de começar de novo?{' '}
            <Link
              href="/cadastrar"
              className="font-medium text-sky-400 underline-offset-4 hover:underline"
            >
              Criar conta
            </Link>
          </p>
        ) : null}
      </div>
    </div>
  )
}
