import { cn } from '@/lib/utils'

/** Marca gráfica da KShop: carrinho em gradiente azul→ciano com linhas de velocidade laranja. */
export function KShopMark({
    className,
    gradientId = 'kshop',
}: {
    className?: string
    gradientId?: string
}) {
    const blueId = `${gradientId}-blue`
    const orangeId = `${gradientId}-orange`

    return (
        <svg viewBox="0 0 48 48" className={className} role="img" aria-label="KShop">
            <defs>
                <linearGradient id={blueId} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#7dd3fc" />
                    <stop offset="45%" stopColor="#22b8ff" />
                    <stop offset="100%" stopColor="#2563eb" />
                </linearGradient>
                <linearGradient id={orangeId} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#fbbf24" />
                    <stop offset="100%" stopColor="#ff7a00" />
                </linearGradient>
            </defs>

            {/* carrinho */}
            <path
                d="M6.5 8.5h4.4l3.4 16.8a4.3 4.3 0 0 0 4.2 3.5h13.4a4.3 4.3 0 0 0 4.2-3.4L38.6 14.5H12.8"
                fill="none"
                stroke={`url(#${blueId})`}
                strokeWidth="3.6"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <circle cx="20.5" cy="36.5" r="2.9" fill={`url(#${blueId})`} />
            <circle cx="32.5" cy="36.5" r="2.9" fill={`url(#${blueId})`} />

            {/* linhas de velocidade */}
            <path
                d="M40.5 18.5h5.2M39.5 23.8h6M38.5 29h5"
                stroke={`url(#${orangeId})`}
                strokeWidth="2.8"
                strokeLinecap="round"
            />
        </svg>
    )
}

/** Logotipo completo: marca + wordmark "KShop". */
export function KShopLogo({
    className,
    compact = false,
    variant = 'dark',
    gradientId,
}: {
    className?: string
    compact?: boolean
    /**
     * `dark` para superfícies escuras (wordmark branco), `light` para superfícies
     * claras e `auto` para seguir o tema activo (`text-foreground`).
     */
    variant?: 'dark' | 'light' | 'auto'
    gradientId?: string
}) {
    return (
        <span className={cn('inline-flex items-center gap-2.5', className)}>
            <KShopMark
                gradientId={gradientId}
                className="size-9 shrink-0 drop-shadow-[0_0_14px_rgba(34,184,255,0.55)]"
            />

            {!compact && (
                <span className="relative text-[1.3rem] font-extrabold italic leading-none tracking-tight">
                    <span className="bg-gradient-to-br from-cyan-200 via-sky-400 to-blue-600 bg-clip-text text-transparent">
                        K
                    </span>
                    <span
                        className={cn(
                            variant === 'dark' && 'text-white',
                            variant === 'light' && 'text-slate-900',
                            variant === 'auto' && 'text-foreground'
                        )}
                    >
                        Shop
                    </span>
                    <span className="absolute -right-2 top-0.5 size-1.5 rotate-45 rounded-[1px] bg-orange-500 shadow-[0_0_10px_rgba(255,122,0,0.9)]" />
                </span>
            )}
        </span>
    )
}
