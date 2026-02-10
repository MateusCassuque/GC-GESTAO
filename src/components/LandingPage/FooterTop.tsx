'use client'

import { Instagram, Linkedin, Github } from "lucide-react"

export default function FooterTop() {

  return (
    <footer className="py-12 px-6 shadow-2xl bg-black/80" id="contato">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">

        <div>
          <h4 className="text-xl font-bold text-primary mb-4">Sobre a Kodeza</h4>
          <p className="text-muted-foreground text-sm">Somos uma startup angolana de tecnologia, criando soluções digitais sob medida e conectadas com a cultura local.</p>
        </div>

        <div>
          <h4 className="text-xl font-bold text-primary mb-4">Links Rápidos</h4>
          <ul className="space-y-2 text-muted-foreground text-sm">
            <li><a href="/" className="hover:text-primary">Home</a></li>
            <li><a href="/about" className="hover:text-primary">Sobre</a></li>
            <li><a href="/contato" className="hover:text-primary">Contato</a></li>
            {/* <li><a href="/#servicos" className="hover:text-primary">Serviços</a></li> */}
            {/* <li><a href="/portifolio" className="hover:text-primary">Portfólio</a></li> */}
            {/* <li><a href="/contato" className="hover:text-primary">Contato</a></li> */}
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-bold text-primary mb-4">Contato</h4>
          <ul className="space-y-2 text-muted-foreground text-sm">
            {/* <li>Email: suporte@kodeza.tech</li> */}
            <li>Tel: +244 953 089 814</li>
            <li>Luanda, Angola</li>
            <li>NIF:  <strong>5002516888</strong></li>
          </ul>
        </div>

        {/* <div>
          <h4 className="text-xl font-bold text-primary mb-4">Segue-nos</h4>
          <div className="flex space-x-4">
            <a href="https://www.instagram.com/kodezza?igsh=YjM1Y3I0NG42YWl4&utm_source=ig_contact_invite" className="hover:text-[#00B894] text-muted-foreground"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="hover:text-primary text-muted-foreground"><Linkedin className="w-5 h-5" /></a>
            <a href="#" className="hover:text-primary text-muted-foreground"><Github className="w-5 h-5" /></a>
          </div>
        </div> */}

      </div>

      <div className="text-center text-muted-foreground font-medium mt-8">
        &copy; {new Date().getFullYear()} Freelancer Angola. Todos os direitos reservados a Kodeza LDA.
      </div>
    </footer>
  )
}
