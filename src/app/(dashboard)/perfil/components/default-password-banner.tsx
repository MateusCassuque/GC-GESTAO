'use client'

import Link from 'next/link'
import { KeyRound, ShieldAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'

/** Aviso destacado quando a conta ainda usa a palavra-passe padrão. */
export function DefaultPasswordBanner() {
    return (
        <div
            role="alert"
            className="flex flex-col gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
        >
            <div className="flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 ring-1 ring-inset ring-amber-500/20 dark:text-amber-400">
                    <ShieldAlert className="size-4" />
                </span>
                <div className="min-w-0">
                    <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">
                        A tua palavra-passe é a padrão do sistema
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-amber-700/80 dark:text-amber-300/70">
                        Por segurança, altera-a agora em{' '}
                        <strong className="font-semibold">
                            Definições → Privacidade
                        </strong>
                        . Enquanto não o fizeres, a tua conta fica mais exposta.
                    </p>
                </div>
            </div>

            <Button
                asChild
                size="sm"
                variant="outline"
                className="shrink-0 border-amber-500/40 bg-background/60 text-amber-800 hover:bg-amber-500/10 dark:text-amber-300"
            >
                <Link href="/settings">
                    Alterar palavra-passe
                    <KeyRound className="size-3.5" />
                </Link>
            </Button>
        </div>
    )
}
