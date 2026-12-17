'use client'

import type { LucideIcon } from 'lucide-react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { cn } from '@/lib/utils'

export const ALL_FILTER_VALUE = '__all__'

interface FinanceFilterSelectProps {
    icon: LucideIcon
    value: string
    onChange: (value: string) => void
    options: { label: string; value: string }[]
    placeholder: string
    allLabel: string
    className?: string
    ariaLabel?: string
}

/**
 * Select de filtro no padrão visual dos separadores do painel financeiro.
 * Usa um valor sentinela porque o Radix Select não permite itens com valor vazio.
 */
export function FinanceFilterSelect({
    icon: Icon,
    value,
    onChange,
    options,
    placeholder,
    allLabel,
    className,
    ariaLabel,
}: FinanceFilterSelectProps) {
    return (
        <Select
            value={value || ALL_FILTER_VALUE}
            onValueChange={(next) => onChange(next === ALL_FILTER_VALUE ? '' : next)}
        >
            <SelectTrigger
                aria-label={ariaLabel ?? placeholder}
                className={cn(
                    'h-9 w-full rounded-xl border-border/70 bg-background/70 px-3 text-sm shadow-none sm:w-[180px]',
                    className
                )}
            >
                <span className="flex min-w-0 items-center gap-2">
                    <Icon className="size-4 shrink-0 text-muted-foreground" />
                    <SelectValue placeholder={placeholder} />
                </span>
            </SelectTrigger>
            <SelectContent className="rounded-xl">
                <SelectItem value={ALL_FILTER_VALUE}>{allLabel}</SelectItem>
                {options.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                        {option.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    )
}
