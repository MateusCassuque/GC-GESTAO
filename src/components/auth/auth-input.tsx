'use client'

import { forwardRef, InputHTMLAttributes, useState } from 'react'
import { Eye, EyeOff, LucideIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

interface AuthInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  icon: LucideIcon
  error?: string
  hint?: string
  isPassword?: boolean
}

export const AuthInput = forwardRef<HTMLInputElement, AuthInputProps>(
  function AuthInput(
    { label, icon: Icon, error, hint, isPassword, id, className, type = 'text', ...props },
    ref
  ) {
    const [visible, setVisible] = useState(false)
    const inputId = id ?? props.name
    const errorId = error ? `${inputId}-error` : undefined
    const hintId = hint ? `${inputId}-hint` : undefined
    const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined

    return (
      <div className="space-y-1.5">
        <label
          htmlFor={inputId}
          className="block text-xs font-medium text-slate-300"
        >
          {label}
        </label>

        <div
          className={cn(
            'group relative flex items-center rounded-xl border bg-white/[0.035] transition duration-200 focus-within:bg-white/[0.055] focus-within:ring-2',
            error
              ? 'border-rose-400/60 focus-within:border-rose-400/70 focus-within:ring-rose-500/15'
              : 'border-white/10 focus-within:border-sky-400/70 focus-within:ring-sky-500/15'
          )}
        >
          <Icon
            className={cn(
              'pointer-events-none absolute left-3.5 size-4 transition',
              error
                ? 'text-rose-300'
                : 'text-slate-500 group-focus-within:text-sky-400'
            )}
            aria-hidden
          />
          <input
            ref={ref}
            id={inputId}
            type={isPassword ? (visible ? 'text' : 'password') : type}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={cn(
              'h-11 w-full bg-transparent pl-10 pr-3 text-sm text-white outline-none placeholder:text-slate-500 disabled:opacity-60',
              isPassword && 'pr-11',
              className
            )}
            {...props}
          />
          {isPassword ? (
            <button
              type="button"
              onClick={() => setVisible((current) => !current)}
              aria-label={
                visible ? 'Ocultar palavra-passe' : 'Mostrar palavra-passe'
              }
              title={visible ? 'Ocultar palavra-passe' : 'Mostrar palavra-passe'}
              className="absolute right-1.5 inline-flex size-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/5 hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40"
            >
              {visible ? (
                <EyeOff className="size-4" aria-hidden />
              ) : (
                <Eye className="size-4" aria-hidden />
              )}
            </button>
          ) : null}
        </div>

        {error ? (
          <p id={errorId} role="alert" className="text-xs text-rose-300">
            {error}
          </p>
        ) : hint ? (
          <p id={hintId} className="text-[11px] text-slate-500">
            {hint}
          </p>
        ) : null}
      </div>
    )
  }
)
