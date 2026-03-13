"use client"

import { SelectWithIcon } from "@/components/lib"
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select"
import { useMarketplace } from "@/store/stock/useMarktplace"
import { Filter } from "lucide-react"


interface props {
    onSort: (value: string) => void
}
const options = [
    { label: 'Mais recentes', value: 'recent' },
    { label: 'Menor preço', value: 'price_asc' },
    { label: 'Maior preço', value: 'price_desc' },
]
export default function ProductFilters({ onSort }: props) {
const {filters}=useMarketplace()
    return (
        <div className="flex gap-4">
            <SelectWithIcon
                icon={Filter}
                onChange={onSort}
                options={options}
                placeholder="Ordenar por"
                not_edit
                value={filters.sort}
            />
            {/* <Select onValueChange={onSort}>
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

            </Select> */}

        </div>
    )
}