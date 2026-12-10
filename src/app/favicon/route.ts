import { NextRequest, NextResponse } from 'next/server'

// Mapa de domínios (host) para favicon
const faviconMap: Record<string, string> = {
    'gc-gestao.vercel.app': '/favicons/www.ico',
    'www.tudo-aqui.shop': '/favicons/loja.ico',
    'tudo-aqui.shop': '/favicons/loja.ico',
}

export async function GET(req: NextRequest) {
    const host = (req.headers.get('host') || '').split(':')[0]
    const faviconPath = faviconMap[host] || '/icon.png'

    // Redireciona para o favicon correto
    return NextResponse.redirect(new URL(faviconPath, `https://${host}`))
}
