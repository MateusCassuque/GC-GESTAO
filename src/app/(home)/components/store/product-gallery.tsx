"use client"

import { useState } from "react"
import Image from "next/image"
import { IProductImage } from "@/types/image"
export default function ProductGallery({ images }: { images: IProductImage[] }) {

    const [selected, setSelected] = useState(images[0])

    return (

        <div className="flex not-sm:flex-col gap-4">

            <div className="flex flex-col gap-2 not-sm:hidden not-sm:sr-only max-h-100 overflow-auto">

                {images.map((img, i) => (

                    <Image
                        width={80}
                        height={80}
                        alt={img.id}
                        key={img.id}
                        src={img.url}
                        onClick={() => setSelected(img)}
                        className="w-20 h-20 object-cover rounded cursor-pointer border"
                    />

                ))}

            </div>

            <div className=" relative sm:w-227.5 sm:min-h-[625] min-h-75">

                <Image
                    alt={selected.id}
                    src={selected.url}
                    fill
                    className=" object-cover rounded-xl"
                />

            </div>

            <div className="flex gap-2 mt-4 sm:hidden notsm:sr-only max-w-full overflow-auto">
                {images.map((img, i) => (
                    <img
                        key={img.id}
                        src={img.url}
                        onClick={() => setSelected(img)}
                        className="w-20 h-20 object-cover rounded cursor-pointer"
                    />
                ))}
            </div>

        </div>
    )
}