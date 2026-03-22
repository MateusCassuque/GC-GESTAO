export const defaultTheme = {
    primary: 'oklch(41.495% 0.12677 258.68)',
    background: 'oklch(1 0 0)',
    foreground: 'oklch(14.559% 0.00278 68.426)',
    accent: 'oklch(0.967 0.001 286.375)',
    muted: 'oklch(0.967 0.001 286.375)',
    border: 'oklch(0.92 0.004 286.32)',
    mode: 'light'
  }

export function getTheme(storeTheme: any) {
    return {
        ...defaultTheme,
        ...storeTheme
    }
  }