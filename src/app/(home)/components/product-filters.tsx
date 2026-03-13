"use client"

import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select"


interface props {
    onSort: (value: string) => void
}
export default function ProductFilters({ onSort }: props) {

    return (
        <div className="flex gap-4">

            <Select onValueChange={onSort}>
                <SelectTrigger className="w-45">
                    <SelectValue placeholder="Ordenar por" />
                </SelectTrigger>

                <SelectContent>

                    <SelectItem value="recent">
                        Mais recentes
                    </SelectItem>

                    <SelectItem value="price_asc">
                        Menor preço
                    </SelectItem>

                    <SelectItem value="price_desc">
                        Maior preço
                    </SelectItem>

                </SelectContent>

            </Select>

        </div>
    )
}