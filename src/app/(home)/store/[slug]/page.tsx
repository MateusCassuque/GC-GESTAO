'use client'

import { SlugInput } from "@/components/shared/SlugInput"
import { useParams } from "next/navigation"


export default function LandingPage() {
    const { slug } = useParams()
    return (
        <main className="flex flex-col">
            slug: {slug?.toString()}

            <SlugInput />
        </main>
    )
}