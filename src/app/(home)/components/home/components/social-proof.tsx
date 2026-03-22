"use client"

const logos = [
    "/images/logos/freelaAO.ico",
    "/images/logos/kodeza.ico",
    "/images/logos/sara.ico",
]

export default function SocialProof() {
    return (
        <section className="py-16 flex justify-center gap-12 flex-wrap">
            {logos.map((logo, i) => (
                <img
                    key={i}
                    src={logo}
                    alt={`Parceiro ${i + 1}`}
                    className="h-12 object-contain opacity-70 hover:opacity-100 transition"
                />
            ))}
        </section>
    )
}
