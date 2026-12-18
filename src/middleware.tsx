import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

function getSubdomain(host: string) {
  const hostname = host.split(':')[0]

  // vercel preview
  if (hostname.includes('.vercel.app')) {
    return hostname.split('.vercel.app')[0]
  }

  // localhost
  if (hostname.includes('localhost')) {
    const parts = hostname.split('.')
    return parts.length > 1 ? parts[0] : null
  }

  // produção
  const parts = hostname.split('.')

  // tudo-aqui.shop → sem subdomínio
  if (parts.length <= 2) return null

  return parts[0]
}

export default async function middleware(request: NextRequest) {
  try {
    const host = request.headers.get('host') || ''
    const subdomain = getSubdomain(host)

    const session =
      process.env.NODE_ENV === 'production'
        ? request.cookies.get('__Secure-authjs.session-token')
        : request.cookies.get('authjs.session-token')

    const { pathname } = request.nextUrl

    const isVercel = host.split('.').includes('gc-gestao')

    const globalRoutes = [
      '/entrar',
      '/cadastrar',
      '/confirmacao',
      '/confirmar-email',
      '/perfil',
      '/deliveryStock',
      '/finances',
      '/orders',
      '/parceiros',
      '/products',
      '/settings',
    ]

    // 🚫 ignorar arquivos estáticos
    if (pathname.startsWith('/_next') || pathname.startsWith('/api') || pathname.includes('.')) {
      return NextResponse.next()
    }

    const isGlobalRoutes = globalRoutes.some(route => pathname === route || pathname.startsWith(route))

    // 🌍 domínio raiz (landing / app)
    const isRootDomain = !subdomain || subdomain === 'gc-gestao' || subdomain === 'www' || subdomain === 'tudo-aqui'

    // 📂 rotas públicas
    const publicPaths = [
      '/',
      '/store/products',
      '/entrar',
      '/entrar',
      '/cadastrar',
      '/terms-and-privacy',
      '/confirmacao',
      '/confirmar-email',
      '/placeholder.png',
      '/privacidade',
      '/termos'
    ]

    // Mudar root por domínio
    if (isVercel && pathname === '/') {
      return NextResponse.rewrite(
        new URL(`/entrar`, request.url)
      )
    }

    // 🏪 SUBDOMÍNIO → loja
    if (!isRootDomain && !isGlobalRoutes && !isVercel) {
      // evita loop
      if (pathname === '/store/products') {
        return NextResponse.redirect(
          new URL('/', request.url)
        )
      } else if (!pathname.startsWith('/store/')) {
        return NextResponse.rewrite(
          new URL(`/store/${subdomain}${pathname}`, request.url)
        )
      }

      const response = NextResponse.next()
      response.headers.set('x-tenant', subdomain || '')
      return response
    }

    if (pathname.startsWith('/store/products/')) { return NextResponse.next() }

    if (publicPaths.includes(pathname)) {
      if ((pathname === '/entrar' || pathname === '/cadastrar') && session) {
        return NextResponse.redirect(
          new URL('/perfil', request.url)
        )
      }
      return NextResponse.next()
    }

    // 🔐 rotas privadas (root app)
    if (!session) {
      return NextResponse.redirect(
        new URL('/entrar', request.url)
      )
    }

    return NextResponse.next()
  } catch (err) {
    console.error('Middleware error:', err)
    return NextResponse.redirect(new URL('/entrar', request.url))
  }
}

export const config = {
  matcher: [
    '/((?!api|_next/|favicon.ico|manifest.json|robots.txt|service-worker.js|icons/|images|videos/).*)'
  ]
}