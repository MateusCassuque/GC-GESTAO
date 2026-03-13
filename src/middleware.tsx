import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export default async function middleware(request: NextRequest) {

  try {
    const session = process.env.NODE_ENV === 'production'
      ? request.cookies.get('__Secure-authjs.session-token')
      : request.cookies.get('authjs.session-token')

    const { pathname } = request.nextUrl

    // Rotas públicas que não exigem sessão
    const publicPaths = [
      '/',
      '/entrar',
      '/cadastrar',
      // '/test',
      '/terms-and-privacy',
      // '/about',
      // '/contato',
      '/confirmacao',
      '/placeholder.png',
    ]

    // if (pathname === '/') {
    //   return NextResponse.redirect(new URL('/entrar', request.nextUrl.origin))
    // }

    if (publicPaths.includes(pathname)) {
      if ((pathname === '/entrar' || pathname === '/cadastrar') && session) {
        return NextResponse.redirect(new URL('/perfil', request.nextUrl.origin))
      }
      return NextResponse.next()
    }

    if (pathname.startsWith('/store')) return NextResponse.next()

    if (!session) {
      return NextResponse.redirect(new URL('/entrar', request.nextUrl.origin))
    }

    return NextResponse.next()
  } catch (err) {
    console.error('Middleware error:', err)
    return NextResponse.redirect(new URL('/entrar'))
  }
}

export const config = {
  matcher: [
    '/((?!api|_next/|favicon.ico|manifest.json|placeholder.png|robots.txt|service-worker.js|humans.txt|opengraph-image.png|icons/|images|videos/).*)'
  ]
}

