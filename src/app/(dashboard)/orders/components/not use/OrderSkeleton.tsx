// Arquivo: components/orders/OrderSkeleton.tsx
'use client'

import { motion } from 'framer-motion'
import { Skeleton } from '@/components/ui/skeleton'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

export function OrderSkeleton() {
    return (
        <div className="space-y-4">
            {/* Versão Desktop */}
            <div className="hidden md:block space-y-2">
                {Array.from({ length: 5 }).map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-center space-x-4 p-4 border rounded-lg"
                    >
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-4 w-32 flex-1" />
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-4 w-16" />
                        <Skeleton className="h-6 w-20" />
                        <Skeleton className="h-8 w-20 rounded-full" />
                    </motion.div>
                ))}
            </div>

            {/* Versão Mobile */}
            <div className="md:hidden space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                    >
                        <Card>
                            <CardHeader className="pb-2">
                                <div className="flex justify-between">
                                    <Skeleton className="h-5 w-32" />
                                    <Skeleton className="h-5 w-24" />
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <Skeleton className="h-4 w-40" />
                                <Skeleton className="h-4 w-24" />
                                <Skeleton className="h-6 w-28" />
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}