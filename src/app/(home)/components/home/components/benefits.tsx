"use client"

const benefits = [
    { title: "Economia de tempo", desc: "Tudo centralizado em uma plataforma." },
    { title: "Aumente vendas", desc: "Receba pagamentos de forma automática." },
    { title: "Controle total", desc: "Analytics em tempo real sobre suas vendas." }
]

export default function Benefits() {
    return (
        <section className="py-24 px-6">
            <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
                {benefits.map((b, i) => (
                    <div key={i} className="p-6 rounded-2xl bg-card/50 backdrop-blur-xl border">
                        <h3 className="text-xl font-bold">{b.title}</h3>
                        <p className="text-muted-foreground mt-2">{b.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}