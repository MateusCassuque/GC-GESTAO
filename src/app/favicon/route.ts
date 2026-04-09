import { NextRequest, NextResponse } from 'next/server'

// Map de domínios para favicon
const faviconMap: Record<string, string> = {
    'https://gc-gestao.vercel.app/': '/favicons/www.ico',
    'https://www.tudo-aqui.shop/': '/favicons/loja.ico',
    'https://tudo-aqui.shop/': '/favicons/loja.ico',
}

export async function GET(req: NextRequest) {
    const host = req.headers.get('host') || ''
    const faviconPath = `https://${host}/${faviconMap[host]}` || `http://${host}/favicons/loja.ico`

    console.log({ faviconPath, host })

    // Redireciona para o favicon correto
    return NextResponse.redirect(faviconPath)
}