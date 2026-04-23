"use client"

import { formatCurrency } from "@/lib/utils"
import { Lot } from "@/types"
import { Check } from "lucide-react"
import { useState } from "react"

export default function ProductVariants({ variants }: { variants: Lot[] }) {

    const [selected, setSelected] = useState<Lot>()

    return (

        <div className="space-y-3">

            <p className="font-medium">
                Escolha uma variação
            </p>

            <div className="flex flex-col gap-2 flex-wrap">
                {variants.map((v) => (
                    <div className="border-b py-1">
                        {v.variante?.filter((e: string) => e != ': ').map((value: string) => (
                            <div className="flex items-center gap-2">
                                <Check className="text-primary h-4 w-4" />
                                <p className="text-sm text-muted-foreground">
                                    {value}
                                </p>
                            </div>
                        ))}

                        <div className="flex my-5 ">
                            <button
                                key={v.id}
                                onClick={() => setSelected(v)}
                                className={`px-3 py-2 border rounded ${selected?.id === v.id ? "border-primary" : ""}`}
                            >

                                {formatCurrency(v.sallerPrice)}

                            </button>
                        </div>

                    </div>
                ))}

            </div>

        </div>
    )
}