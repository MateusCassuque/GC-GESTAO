"use client"

export default function Footer() {
    return (
        <footer className="py-12 px-6 bg-background/50 mt-24 border-t">
            <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-muted-foreground">&copy; 2026 Gota D' Sol. Todos os direitos reservados.</p>
                <div className="flex gap-6">
                    <a href="#" className="hover:text-primary">Termos</a>
                    <a href="#" className="hover:text-primary">Privacidade</a>
                    <a href="#" className="hover:text-primary">Contato</a>
                </div>
            </div>
        </footer>
    )
}