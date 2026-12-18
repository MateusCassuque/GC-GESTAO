"use client"

import { useEffect, useMemo, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
  Lock,
  Mail,
  ShoppingBag,
  Store,
  User,
  UserPlus,
  X,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Form, FormField } from "@/components/ui/form"
import { registerSchema } from "@/lib/validations/auth"
import { useUserStore } from "@/store"
import { cn } from "@/lib/utils"
import { AuthInput } from "./auth-input"

type CadastroFormValues = z.infer<typeof registerSchema>

const roleOptions = [
  {
    value: "STORE_OWNER" as const,
    icon: Store,
    title: "Quero vender",
    description:
      "Crie a minha loja e gerir encomendas, stock e finanças num só lugar.",
  },
  {
    value: "CUSTOMER" as const,
    icon: ShoppingBag,
    title: "Quero comprar",
    description:
      "Compre nas lojas KShop e acompanhe os meus pedidos com facilidade.",
  },
]

const passwordRequirements = [
  {
    label: "Mínimo 8 caracteres",
    test: (value: string) => value.length >= 8,
  },
  {
    label: "Uma letra maiúscula",
    test: (value: string) => /[A-Z]/.test(value),
  },
  {
    label: "Uma letra minúscula",
    test: (value: string) => /[a-z]/.test(value),
  },
  {
    label: "Pelo menos um número",
    test: (value: string) => /[0-9]/.test(value),
  },
  {
    label: "Um caractere especial",
    test: (value: string) => /[^A-Za-z0-9]/.test(value),
  },
]

export default function CadastroForm() {
  const form = useForm<CadastroFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: undefined,
      terms: false,
    },
  })

  const route = useRouter()
  const { createUser, loading, error, clearError } = useUserStore()
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    clearError()
  }, [clearError])

  const passwordValue = form.watch("password") ?? ""

  const requirements = useMemo(
    () =>
      passwordRequirements.map((requirement) => ({
        ...requirement,
        met: requirement.test(passwordValue),
      })),
    [passwordValue]
  )

  const submittingForm = loading || submitting

  const onSubmit = async (values: CadastroFormValues) => {
    setSubmitting(true)
    try {
      const result = await createUser({
        email: values.email.trim().toLowerCase(),
        password: values.password,
        name: values.name.trim(),
        role: values.role,
      })

      if (result?.id) {
        const email = encodeURIComponent(values.email.trim().toLowerCase())
        route.push(
          `/confirmacao?email=${email}&sent=${result.emailSent ? "1" : "0"}`
        )
      }
    } finally {
      setSubmitting(false)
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
          name="name"
          render={({ field, fieldState }) => (
            <AuthInput
              label="Nome completo"
              icon={User}
              autoComplete="name"
              placeholder="Ex.: Ana Manuel"
              error={fieldState.error?.message}
              {...field}
            />
          )}
        />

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
            <div className="space-y-2">
              <AuthInput
                label="Palavra-passe"
                icon={Lock}
                isPassword
                autoComplete="new-password"
                placeholder="Crie uma palavra-passe segura"
                error={fieldState.error?.message}
                {...field}
              />
              <ul
                aria-label="Requisitos da palavra-passe"
                className="grid grid-cols-1 gap-1 pt-0.5 sm:grid-cols-2"
              >
                {requirements.map((requirement) => (
                  <li
                    key={requirement.label}
                    className={cn(
                      "flex items-center gap-1.5 text-[11px] transition-colors",
                      requirement.met ? "text-emerald-300" : "text-slate-500"
                    )}
                  >
                    {requirement.met ? (
                      <Check className="size-3.5 shrink-0" aria-hidden />
                    ) : (
                      <X className="size-3.5 shrink-0" aria-hidden />
                    )}
                    {requirement.label}
                  </li>
                ))}
              </ul>
            </div>
          )}
        />

        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field, fieldState }) => (
            <AuthInput
              label="Confirmar palavra-passe"
              icon={Lock}
              isPassword
              autoComplete="new-password"
              placeholder="Repita a palavra-passe"
              error={fieldState.error?.message}
              {...field}
            />
          )}
        />

        <FormField
          control={form.control}
          name="role"
          render={({ field, fieldState }) => (
            <div className="space-y-1.5">
              <p className="block text-xs font-medium text-slate-300">
                Tipo de conta
              </p>
              <div
                role="radiogroup"
                aria-label="Tipo de conta"
                className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
              >
                {roleOptions.map((option) => {
                  const Icon = option.icon
                  const selected = field.value === option.value
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => {
                        field.onChange(option.value)
                        form.clearErrors("role")
                      }}
                      className={cn(
                        "group relative flex flex-col items-start rounded-xl border p-3.5 text-left transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40",
                        selected
                          ? "border-sky-400/70 bg-sky-500/10 shadow-[0_0_0_1px_rgba(56,189,248,0.25)]"
                          : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05]"
                      )}
                    >
                      <span
                        className={cn(
                          "mb-2 inline-flex size-8 items-center justify-center rounded-lg transition",
                          selected
                            ? "bg-sky-400/20 text-sky-300"
                            : "bg-white/5 text-slate-400 group-hover:text-slate-200"
                        )}
                      >
                        <Icon className="size-4" aria-hidden />
                      </span>
                      <span className="text-sm font-semibold text-white">
                        {option.title}
                      </span>
                      <span className="mt-1 text-[11px] leading-relaxed text-slate-400">
                        {option.description}
                      </span>
                      {selected ? (
                        <CheckCircle2
                          className="absolute right-3 top-3 size-4 text-sky-300"
                          aria-hidden
                        />
                      ) : null}
                    </button>
                  )
                })}
              </div>
              {fieldState.error?.message ? (
                <p role="alert" className="text-xs text-rose-300">
                  {fieldState.error.message}
                </p>
              ) : null}
            </div>
          )}
        />

        <FormField
          control={form.control}
          name="terms"
          render={({ field, fieldState }) => (
            <div className="space-y-1.5 pt-1">
              <div className="flex items-start gap-2.5">
                <Checkbox
                  id="terms"
                  checked={field.value === true}
                  onCheckedChange={(checked) => field.onChange(checked === true)}
                  aria-invalid={fieldState.error ? true : undefined}
                  className="mt-0.5 border-white/20 data-[state=checked]:border-sky-400 data-[state=checked]:bg-sky-400 data-[state=checked]:text-[#03101f]"
                />
                <label
                  htmlFor="terms"
                  className="text-xs leading-relaxed text-slate-400"
                >
                  Li e aceito os{" "}
                  <Link
                    href="/termos"
                    className="font-medium text-sky-400 underline-offset-4 hover:underline"
                  >
                    Termos e Condições
                  </Link>{" "}
                  e a{" "}
                  <Link
                    href="/privacidade"
                    className="font-medium text-sky-400 underline-offset-4 hover:underline"
                  >
                    Política de Privacidade
                  </Link>
                  .
                </label>
              </div>
              {fieldState.error?.message ? (
                <p role="alert" className="text-xs text-rose-300">
                  {fieldState.error.message}
                </p>
              ) : null}
            </div>
          )}
        />

        {error ? (
          <p
            role="alert"
            className="rounded-xl border border-rose-400/20 bg-rose-400/10 px-3.5 py-2.5 text-xs text-rose-200"
          >
            {error}
          </p>
        ) : null}

        <Button
          type="submit"
          className="h-11 w-full rounded-xl text-sm font-semibold"
          disabled={submittingForm}
        >
          {submittingForm ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden /> A criar
              conta…
            </>
          ) : (
            <>
              <UserPlus className="size-4" aria-hidden /> Criar conta grátis
              <ArrowRight className="size-4" aria-hidden />
            </>
          )}
        </Button>
      </form>
    </Form>
  )
}
