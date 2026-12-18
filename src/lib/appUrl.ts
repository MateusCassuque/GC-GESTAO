import { headers } from 'next/headers'

/**
 * Devolve o URL público da aplicação (domínio raiz), usado em links enviados
 * por email. Prefere NEXTAUTH_URL e só usa os headers como fallback.
 */
export async function getAppUrl() {
    const configured = process.env.NEXTAUTH_URL?.trim().replace(/^['"]|['"]$/g, '')
    if (configured) return configured.replace(/\/+$/, '')

    const headerStore = await headers()
    const host = headerStore.get('x-forwarded-host') ?? headerStore.get('host')
    if (host) {
        const isLocal = host.startsWith('localhost') || host.startsWith('127.')
        const proto = headerStore.get('x-forwarded-proto') ?? (isLocal ? 'http' : 'https')
        return `${proto}://${host}`
    }

    return 'http://localhost:3000'
}
