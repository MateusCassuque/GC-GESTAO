"use client"

import { Card, CardContent } from "@/components/ui/card"
import { ArrowUpRight, ArrowDownRight } from "lucide-react"

interface Props {
    title: string
    value: string | number
    growth?: number
    icon: React.ReactNode
}

export function KpiCard({ title, value, growth, icon }: Props) {
    const isPositive = growth && growth > 0

    return (
        <Card className="rounded-2xl shadow-sm hover:shadow-md transition">
            <CardContent className="px-5 flex justify-between items-center">
                <div>
                    <p className="text-sm text-muted-foreground">{title}</p>
                    <h3 className="text-2xl font-bold mt-1">{value}</h3>

                    {growth !== undefined && (
                        <div className="flex items-center mt-2 text-sm">
                            {isPositive ? (
                                <ArrowUpRight className="h-4 w-4 text-emerald-500 mr-1" />
                            ) : (
                                <ArrowDownRight className="h-4 w-4 text-red-500 mr-1" />
                            )}
                            <span className={isPositive ? "text-emerald-500" : "text-red-500"}>
                                {growth}%
                            </span>
                        </div>
                    )}
                </div>

                <div className="bg-primary/10 p-3 rounded-xl">
                    {icon}
                </div>
            </CardContent>
        </Card>
    )
}