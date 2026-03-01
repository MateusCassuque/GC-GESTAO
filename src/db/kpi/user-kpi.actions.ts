"use server"

import { prisma } from "@/lib/prisma"

export async function getUserKPIs(storeId: string) {
    const users = await prisma.user.groupBy({
        by: ["role"],
        where: { storeId },
        _count: true
    })

    return { users }
}