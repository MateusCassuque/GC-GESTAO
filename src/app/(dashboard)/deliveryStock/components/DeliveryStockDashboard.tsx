"use client"

import { motion } from "framer-motion"

import { DeliveryStockKpis } from "./DeliveryStockKpis"
// import { AssignStockModal } from "./AssignStockModal"

export function DeliveryStockDashboard({ data }: any) {

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
        >

            <div className="flex items-center justify-between">

                <div>
                    <h1 className="text-2xl font-bold">
                        Stock dos Entregadores
                    </h1>

                    <p className="text-muted-foreground">
                        Gestão de consignação de produtos
                    </p>
                </div>

                {/* <AssignStockModal /> */}

            </div>

            <DeliveryStockKpis data={data} />
        </motion.div>
    )
}