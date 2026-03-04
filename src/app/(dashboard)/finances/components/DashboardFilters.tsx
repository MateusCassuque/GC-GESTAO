"use client"

import { Button } from "@/components/ui/button"
import { Period } from "@/lib/mock/kpi-data"

interface Props {
    value: Period
    onChange: (value: Period) => void
}

const options: { label: string; value: Period }[] = [
    { label: "Hoje", value: "today" },
    { label: "7 dias", value: "7d" },
    { label: "30 dias", value: "30d" },
    { label: "12 meses", value: "12m" }
]

export function DashboardFilters({ value, onChange }: Props) {
    return (
        <div className="flex flex-wrap gap-2">
            {options.map(option => (
                <Button
                    key={option.value}
                    variant={value === option.value ? "default" : "outline"}
                    size="sm"
                    onClick={() => onChange(option.value)}
                >
                    {option.label}
                </Button>
            ))}
        </div>
    )
}