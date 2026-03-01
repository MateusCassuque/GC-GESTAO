import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Props {
    orders: {
        id: string
        customer: string
        total: number
        status: string
    }[]
}

export function RecentOrdersTable({ orders }: Props) {
    return (
        <Card className="rounded-2xl shadow-sm">
            <CardHeader>
                <CardTitle>Pedidos Recentes</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="text-muted-foreground border-b">
                            <tr>
                                <th className="text-left py-2">ID</th>
                                <th className="text-left py-2">Cliente</th>
                                <th className="text-left py-2">Total</th>
                                <th className="text-left py-2">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map(order => (
                                <tr key={order.id} className="border-b">
                                    <td className="py-3">{order.id}</td>
                                    <td>{order.customer}</td>
                                    <td>
                                        {order.total.toLocaleString("pt-AO")} Kz
                                    </td>
                                    <td>{order.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </CardContent>
        </Card>
    )
}