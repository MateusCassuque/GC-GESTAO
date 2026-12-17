'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { cn } from '@/lib/utils'

export function ThemeToggle({ className, full = false }: { className?: string; full?: boolean }) {
    const { resolvedTheme, setTheme } = useTheme()
    const [mounted, setMounted] = useState(false)

    useEffect(() => setMounted(true), [])

    const isDark = mounted ? resolvedTheme === 'dark' : true
    const label = isDark ? 'Mudar para tema claro' : 'Mudar para tema escuro'
    const Icon = isDark ? Sun : Moon

    if (full) {
        return (
            <button
                type="button"
                onClick={() => setTheme(isDark ? 'light' : 'dark')}
                aria-label={label}
                className={cn(
                    'inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card/60 px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent',
                    className
                )}
            >
                <Icon className="size-4 text-primary" />
                {isDark ? 'Tema claro' : 'Tema escuro'}
            </button>
        )
    }

    return (
        <button
            type="button"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            aria-label={label}
            title={label}
            className={cn(
                'inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-card/70 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground',
                className
            )}
        >
            <Icon className="size-[18px]" />
        </button>
    )
}
