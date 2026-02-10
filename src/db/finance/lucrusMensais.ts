// import { prisma } from "@/lib/prisma";

// const summary = await prisma.transaction.groupBy({
//     by: ['type'],
//     where: {
//         storeId,
//         createdAt: {
//             gte: startOfMonth,
//             lte: endOfMonth
//         }
//     },
//     _sum: {
//         amount: true
//     }
//   })