'use client'

import { forwardRef, type ComponentProps, type ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

interface FieldInputProps extends ComponentProps<typeof Input> {
    icon: LucideIcon
    suffix?: ReactNode
}

/** Campo de texto com ícone e, opcionalmente, sufixo (ex.: AOA, un.). */
export const FieldInput = forwardRef<HTMLInputElement, FieldInputProps>(
    function FieldInput(
        { icon: Icon, suffix, className, ...props },
        ref
    ) {
        return (
            <div className="flex h-10 items-center gap-2 rounded-xl border bg-background px-3 shadow-xs transition-colors focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/10">
                <Icon className="size-4 shrink-0 text-muted-foreground" />
                <Input
                    ref={ref}
                    {...props}
                    className={cn(
                        'h-full border-0 bg-transparent px-0 py-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0',
                        className
                    )}
                />
                {suffix ? (
                    <span className="shrink-0 text-[11px] font-medium text-muted-foreground">
                        {suffix}
                    </span>
                ) : null}
            </div>
        )
    }
)

interface FieldTextareaProps extends ComponentProps<typeof Textarea> {
    icon: LucideIcon
}

/** Área de texto com ícone, alinhada visualmente aos restantes campos. */
export const FieldTextarea = forwardRef<HTMLTextAreaElement, FieldTextareaProps>(
    function FieldTextarea({ icon: Icon, className, ...props }, ref) {
        return (
            <div className="flex items-start gap-2 rounded-xl border bg-background px-3 py-2 shadow-xs transition-colors focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/10">
                <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <Textarea
                    ref={ref}
                    {...props}
                    className={cn(
                        'min-h-20 resize-none border-0 bg-transparent px-0 py-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0',
                        className
                    )}
                />
            </div>
        )
    }
)
