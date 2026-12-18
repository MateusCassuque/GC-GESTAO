"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Mail, Lock, Loader2, LogIn, MailWarning, Send } from "lucide-react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { Form, FormField } from "@/components/ui/form"
import { Button } from "@/components/ui/button"
import { loginSchema } from "@/lib/validations/auth"
import { resendVerificationEmail } from "@/db/user/emailVerificationActions"
import { AuthInput } from "./auth-input"

type LoginFormValues = z.infer<typeof loginSchema>

interface ILoginProps {
  onPanding: (panding: boolean) => void
}

export const LoginForm: React.FC<ILoginProps> = ({ onPanding }) => {
  const [loading, setLoading] = useState(false)
  const [unverifiedEmail, setUnverifiedEmail] = useState<string | null>(null)
  const [resending, setResending] = useState(false)
  const [resendMessage, setResendMessage] = useState<string | null>(null)

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const route = useRouter()

  const onSubmit = async (values: LoginFormValues) => {
    const email = values.email.trim().toLowerCase()
    setLoading(true)
    setUnverifiedEmail(null)
    setResendMessage(null)

    try {
      const response = await signIn("credentials", {
        email,
        password: values.password,
        redirect: false,
      })

      if (response?.error) {
        if (response.code === "email_not_verified") {
          form.setValue("password", "")
          setUnverifiedEmail(email)
          toast.error("Confirme o seu email antes de iniciar sessão.", {
            position: "top-center",
          })
          return
        }

        form.setValue("password", "")
        toast.error("Email ou palavra-passe incorretos. Verifique e tente novamente.", {
          position: "top-center",
        })
        return
      }

      onPanding(true)
      route.replace("/perfil")
      route.refresh()
    } catch {
      toast.error("Não foi possível iniciar sessão. Tente novamente.", {
        position: "top-center",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleResend = async () => {
    if (!unverifiedEmail || resending) return
    setResending(true)
    setResendMessage(null)

    try {
      const result = await resendVerificationEmail(unverifiedEmail)
      if (result.success) {
        const message =
          result.message ||
          "Email de confirmação reenviado. Verifique a sua caixa de entrada."
        setResendMessage(message)
        toast.success(message, { position: "top-center" })
      } else {
        const message =
          result.error ||
          "Não foi possível reenviar o email de confirmação. Tente novamente."
        setResendMessage(message)
        toast.error(message, { position: "top-center" })
      }
    } catch {
      setResendMessage(
        "Não foi possível reenviar o email de confirmação. Tente novamente."
      )
    } finally {
      setResending(false)
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-4"
        noValidate
      >
        <FormField
          control={form.control}
          name="email"
          render={({ field, fieldState }) => (
            <AuthInput
              label="Email"
              icon={Mail}
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="nome@exemplo.com"
              error={fieldState.error?.message}
              {...field}
            />
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field, fieldState }) => (
            <AuthInput
              label="Palavra-passe"
              icon={Lock}
              isPassword
              autoComplete="current-password"
              placeholder="A sua palavra-passe"
              error={fieldState.error?.message}
              {...field}
            />
          )}
        />

        {unverifiedEmail ? (
          <div
            role="alert"
            className="rounded-xl border border-amber-400/20 bg-amber-400/10 p-3.5 text-xs text-amber-100"
          >
            <p className="flex items-start gap-2.5 leading-relaxed">
              <MailWarning className="mt-0.5 size-4 shrink-0 text-amber-300" aria-hidden />
              <span>
                A sua conta ainda não foi confirmada. Abra o link que enviámos
                para{" "}
                <strong className="font-semibold text-amber-50">
                  {unverifiedEmail}
                </strong>
                .
              </span>
            </p>
            <button
              type="button"
              onClick={handleResend}
              disabled={resending}
              className="mt-2.5 inline-flex items-center gap-1.5 font-medium text-amber-200 underline-offset-4 transition hover:text-amber-100 hover:underline disabled:cursor-not-allowed disabled:opacity-60"
            >
              {resending ? (
                <Loader2 className="size-3.5 animate-spin" aria-hidden />
              ) : (
                <Send className="size-3.5" aria-hidden />
              )}
              {resending
                ? "A reenviar email…"
                : "Reenviar email de confirmação"}
            </button>
            {resendMessage ? (
              <p className="mt-1.5 text-[11px] leading-relaxed text-amber-200/90">
                {resendMessage}
              </p>
            ) : null}
          </div>
        ) : null}

        <Button
          type="submit"
          className="h-11 w-full rounded-xl text-sm font-semibold"
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden /> A entrar…
            </>
          ) : (
            <>
              Entrar <LogIn className="size-4" aria-hidden />
            </>
          )}
        </Button>
      </form>
    </Form>
  )
}
