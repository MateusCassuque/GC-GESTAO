"use client"

import { Lot } from "@/types"
import { useState } from "react"

export default function ProductVariants({ variants }: { variants :Lot[]}) {

    const [selected, setSelected] = useState<Lot>()

    return (

        <div className="space-y-3">

            <p className="font-medium">
                Escolha uma opção
            </p>

            <div className="flex gap-2 flex-wrap">

                {variants.map((v) => (

                    <button
                        key={v.id}
                        onClick={() => setSelected(v)}
                        className={`px-3 py-2 border rounded ${selected?.id === v.id ? "border-primary" : ""
                            }`}
                    >

                        {v.unitCost}

                    </button>

                ))}

            </div>

        </div>
    )
}