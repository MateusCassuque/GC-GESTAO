'use client'

import { useMemo } from 'react'

export function useTheme() {
    const isDark = false // pode depois ligar com context

    const colors = useMemo(() => {
        return {
            primary: isDark ? '#f59e0b' : '#d97706',
            secondary: isDark ? '#6366f1' : '#4f46e5',
            success: '#16a34a',
            error: '#dc2626',
            background: isDark ? '#0f172a' : '#f8fafc',
            card: isDark ? '#1e293b' : '#ffffff',
            text: isDark ? '#f1f5f9' : '#0f172a',
            muted: isDark ? '#94a3b8' : '#64748b'
        }
    }, [isDark])

    return { colors, isDark }
}