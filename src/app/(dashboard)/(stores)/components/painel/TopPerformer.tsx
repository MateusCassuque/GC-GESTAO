'use client'


import { useStore } from "@/store"
import { motion } from "framer-motion"
import Image from "next/image"
export function TopPerformer({ title, name, value, color, quantity, image }: any) {
    const { currentStore } = useStore()
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            className={`p-6 rounded-2xl  text-white bg-linear-to-r ${color} shadow-xl`}
        >
            <div className="flex flex-wrap items-center justify-center">
                <div className="relative sm:w-30 w-25 sm:h-30 h-25 m-4">
                    <Image
                        fill
                        alt={`foto de perfil de ${name}`}
                        src={image || currentStore?.logo || `/placeholder.png`}
                        className='rounded-3xl'
                    />
                </div>

                <div className="">
                    <p className="opacity-80">{title}</p>
                    <h2 className="sm:text-lg font-semibold mt-2">{name}</h2>
                    {quantity ? <p className="opacity-80 text-sm">total: {quantity}</p> : null}

                    <p className="text-2xl font-bold mt-4">{value}</p>
                </div>
            </div>
        </motion.div>
    )
}