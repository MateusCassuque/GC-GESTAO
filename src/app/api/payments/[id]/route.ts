import { AprovPayment, AprovPaymentOrder, GetPaymentById, PaymentReject } from "@/db"
import { NextResponse } from "next/server"


export async function GET(req: Request, context: any) {
    try {
        const { id } = await context.params as { id: string }

        const payments = await GetPaymentById(id)
        return NextResponse.json(payments)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao PROCESSAR os dados.' } })
    }
}

export async function POST(req: Request, context: any) {
    try {
        const { id } = await context.params as { id: string }

        const payments = await AprovPaymentOrder(id)
        return NextResponse.json(payments)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao PROCESSAR os dados.' } })
    }
}

export async function PATCH(req: Request, context: any) {
    try {
        const { id } = await context.params as { id: string }

        const payments = await AprovPayment(id)
        return NextResponse.json(payments)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao PROCESSAR os dados.' } })
    }
}

export async function DELETE(req: Request, context: any) {
    try {
        const { id } = await context.params as { id: string }

        const payments = await PaymentReject(id)
        return NextResponse.json(payments)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao PROCESSAR os dados.' } })
    }
}