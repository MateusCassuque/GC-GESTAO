'use client'

import { useEffect, useState } from 'react'

export function SlugInput() {
    const [slug, setSlug] = useState('')
    const [slugText, setSlugText] = useState('')
    const [available, setAvailable] = useState(null)

    useEffect(() => {
        const delay = setTimeout(async () => {
            if (!slugText) return

            const res = await fetch(`/api/slug?slug=${slugText}`)
            const data = await res.json()

            setAvailable(data.available)
            setSlug(data.slug)
        }, 500)

        return () => clearTimeout(delay)
    }, [slugText])

    return (
        <div>
            <input
                value={slugText}
                onChange={(e) => setSlugText(e.target.value)}
                placeholder="nomedaloja"
                className="border p-2"
            />

            {available === true && (
                <p className="text-green-500">Disponível ✅</p>
            )}

            {available === false && (
                <p className="text-red-500">Indisponível ❌</p>
            )}

            {slug}
        </div>
    )
}