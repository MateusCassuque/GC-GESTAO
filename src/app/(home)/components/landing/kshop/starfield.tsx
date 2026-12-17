import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'

/** PRNG determinístico: o mesmo campo de estrelas no servidor e no cliente. */
function mulberry32(seed: number) {
    return function () {
        let t = (seed += 0x6d2b79f5)
        t = Math.imul(t ^ (t >>> 15), t | 1)
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }
}

type Tone = 'soft' | 'accent' | 'bright'

type Star = {
    left: number
    top: number
    size: number
    opacity: number
    duration: number
    delay: number
    tone: Tone
}

const STAR_COUNT = 130

const stars: Star[] = (() => {
    const rand = mulberry32(0x4b5368)
    const list: Star[] = []

    for (let i = 0; i < STAR_COUNT; i++) {
        const r = rand()
        const tone: Tone = r > 0.93 ? 'bright' : r > 0.83 ? 'accent' : 'soft'
        const size = tone === 'bright' ? 2.2 : tone === 'accent' ? 1.6 : 1.1 + rand() * 0.3

        list.push({
            left: +(rand() * 100).toFixed(2),
            top: +(rand() * 100).toFixed(2),
            size: +size.toFixed(1),
            opacity: +(0.3 + rand() * 0.55).toFixed(2),
            duration: +(2.8 + rand() * 4.4).toFixed(2),
            delay: +(rand() * 6).toFixed(2),
            tone,
        })
    }

    return list
})()

type Sparkle = {
    left: number
    top: number
    size: number
    opacity: number
    duration: number
    delay: number
}

const SPARKLE_COUNT = 7

const sparkles: Sparkle[] = (() => {
    const rand = mulberry32(0x53504b)
    const list: Sparkle[] = []

    for (let i = 0; i < SPARKLE_COUNT; i++) {
        list.push({
            // espalhadas pela metade superior, longe das margens
            left: +(8 + rand() * 84).toFixed(2),
            top: +(2 + rand() * 46).toFixed(2),
            size: +(11 + rand() * 9).toFixed(1),
            opacity: +(0.45 + rand() * 0.4).toFixed(2),
            duration: +(4.5 + rand() * 4.5).toFixed(2),
            delay: +(rand() * 6).toFixed(2),
        })
    }

    return list
})()

/** Estrela de quatro pontas (sparkle). */
function SparkleShape({ size, tone }: { size: number; tone: 'sky' | 'white' }) {
    return (
        <svg
            viewBox="0 0 24 24"
            width={size}
            height={size}
            className={cn(
                'shrink-0',
                tone === 'sky'
                    ? 'fill-sky-500/70 dark:fill-cyan-200/90'
                    : 'fill-sky-600/60 dark:fill-white/90'
            )}
        >
            <path d="M12 0c.9 7.3 4.7 11.1 12 12-7.3.9-11.1 4.7-12 12-.9-7.3-4.7-11.1-12-12 7.3-.9 11.1-4.7 12-12Z" />
        </svg>
    )
}

/**
 * Fundo estrelado da hero — estrelas pequenas a cintilar + alguns sparkles,
 * com fade radial para não competir com o texto. Segue o tema (claro/escuro).
 */
export function KShopStarfield({ className }: { className?: string }) {
    return (
        <div
            aria-hidden
            className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
        >
            {stars.map((s, i) => (
                <span
                    key={i}
                    className={cn(
                        'kshop-star',
                        s.tone === 'soft' && 'bg-sky-600/35 dark:bg-slate-200/80',
                        s.tone === 'accent' && 'bg-sky-500/50 dark:bg-sky-200/90',
                        s.tone === 'bright' &&
                            'bg-sky-500/75 shadow-[0_0_8px_1px_rgba(56,189,248,0.45)] dark:bg-white dark:shadow-[0_0_10px_2px_rgba(125,211,252,0.75)]'
                    )}
                    style={
                        {
                            left: `${s.left}%`,
                            top: `${s.top}%`,
                            width: s.size,
                            height: s.size,
                            '--star-o': s.opacity,
                            '--star-d': `${s.duration}s`,
                            '--star-delay': `${s.delay}s`,
                        } as CSSProperties
                    }
                />
            ))}

            {sparkles.map((s, i) => (
                <span
                    key={`sp-${i}`}
                    className="kshop-sparkle"
                    style={
                        {
                            left: `${s.left}%`,
                            top: `${s.top}%`,
                            '--star-o': s.opacity,
                            '--star-d': `${s.duration}s`,
                            '--star-delay': `${s.delay}s`,
                        } as CSSProperties
                    }
                >
                    <SparkleShape size={s.size} tone={i % 2 === 0 ? 'sky' : 'white'} />
                </span>
            ))}
        </div>
    )
}
