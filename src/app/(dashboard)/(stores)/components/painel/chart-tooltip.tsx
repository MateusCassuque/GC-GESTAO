'use client'

import { formatCurrency } from '@/lib/utils'
import { cn } from '@/lib/utils'

type TooltipFormatter = (value: number, name?: string) => string

interface TooltipPayloadItem {
    color?: string
    stroke?: string
    fill?: string
    value?: number | string
    name?: string
    dataKey?: string | number
    payload?: { fill?: string }
}

interface ChartTooltipProps {
    active?: boolean
    payload?: TooltipPayloadItem[]
    label?: string | number
    formatter?: TooltipFormatter
    labelFormatter?: (label: string | number) => string
    className?: string
}

/**
 * Tooltip único e consistente para todos os gráficos do painel.
 * Superfície "glass" com indicadores coloridos e valores tabulares.
 */
export function ChartTooltip({
    active,
    payload,
    label,
    formatter,
    labelFormatter,
    className,
}: ChartTooltipProps) {
    if (!active || !payload?.length) return null

    const format = formatter ?? ((value: number) => formatCurrency(Number(value) || 0))

    return (
        <div
            className={cn(
                'min-w-36 rounded-xl border bg-popover/95 px-3 py-2 text-xs shadow-lg backdrop-blur',
                className
            )}
        >
            {label !== undefined && label !== '' ? (
                <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                    {labelFormatter ? labelFormatter(label) : label}
                </p>
            ) : null}

            <div className="space-y-1">
                {payload.map((item, index) => {
                    const color =
                        item.color ||
                        item.stroke ||
                        item.fill ||
                        item.payload?.fill ||
                        'var(--chart-1)'

                    return (
                        <div
                            key={`${item.dataKey ?? item.name ?? index}`}
                            className="flex items-center justify-between gap-4"
                        >
                            <span className="flex min-w-0 items-center gap-1.5">
                                <span
                                    aria-hidden
                                    className="size-2 shrink-0 rounded-full"
                                    style={{ backgroundColor: color }}
                                />
                                <span className="truncate text-muted-foreground">
                                    {item.name}
                                </span>
                            </span>
                            <span className="shrink-0 font-semibold tabular-nums text-foreground">
                                {format(Number(item.value) || 0, item.name)}
                            </span>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
