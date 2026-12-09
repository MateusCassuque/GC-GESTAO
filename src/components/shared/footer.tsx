import Link from "next/link"

export default function Footer() {
  return (
    <>
      {/* Footer */}
      <footer className="mt-12 border-t border-white/[0.08] py-6 text-center text-sm text-muted-foreground">
        <div className="space-x-4">
          <Link href="/privacidade" className="transition-colors hover:text-primary">Política de Privacidade</Link>
          <Link href="/termos" className="transition-colors hover:text-primary">Termos</Link>
          <Link href="/#contacto" className="transition-colors hover:text-primary">Contacto</Link>
        </div>
        <p className="mt-4">© {new Date().getFullYear()} KShop · Todos os direitos reservados a <strong>KODEZA LDA</strong>.</p>
      </footer>
    </>
  )
}
