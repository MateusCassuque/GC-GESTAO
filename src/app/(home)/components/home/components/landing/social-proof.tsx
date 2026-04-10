export default function SocialProof() {
    return (
        <section className="py-20 px-6 bg-muted/40 text-center">
            <h2 className="text-3xl font-bold mb-10">
                Pessoas já estão vendendo com Tudo-Aqui
            </h2>

            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {[
                    {desc:'Fiz minhas primeiras vendas em 2 dias',name:'José Sambuanda'},
                    {desc:'Agora organizo tudo pelo telemóvel',name:'Ana Bela Cordeiro'},
                    {desc:'Comecei sem saber quase nada',name:'Edgar Afonso'}
                ].map((t, i) => (
                    <div key={i} className="p-6 rounded-xl bg-background shadow">
                        <h4 className="mt-4 font-bold">{t.name}</h4>
                        <p className="text-muted-foreground">"{t.desc}"</p>
                    </div>
                ))}
            </div>
        </section>
    )
  }