import { Button } from '@/components/ui/button'
import { Store } from 'lucide-react'
import Link from 'next/link'

export default function FinalCTA() {
    return (
        <section className="py-24 px-6 text-center bg-primary text-primary-foreground">
            <h2 className="text-3xl font-bold mb-6">
                Comece hoje ou continue perdendo vendas
            </h2>

            <Button size="lg" variant="secondary" asChild>
                <Link href={'/cadastrar'}>
                    Criar Loja Grátis agora
                    <Store/>
                </Link>
            </Button>

            <p className="mt-4 text-sm opacity-80">
                Quanto mais cedo começar, mais cedo começa a vender
            </p>
        </section>
    )
}