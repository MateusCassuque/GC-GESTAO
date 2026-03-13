"use client"

import { useState } from "react"

export default function ProductGallery({ images }: { images: string[] }) {
    const [selected, setSelected] = useState(images[0])

    return (
        <div>

            <img
                src={selected}
                className="w-full h-96 object-cover rounded-xl"
            />

            <div className="flex gap-2 mt-4">
                {images.map((img, i) => (
                    <img
                        key={i}
                        src={img}
                        onClick={() => setSelected(img)}
                        className="w-20 h-20 object-cover rounded cursor-pointer"
                    />
                ))}
            </div>

        </div>
    )
}