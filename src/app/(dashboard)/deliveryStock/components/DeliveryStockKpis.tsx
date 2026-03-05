import { Card } from "@/components/ui/card"

export function DeliveryStockKpis({ data }: any) {

    const totalUnits = data.reduce(
        (acc: number, item: any) => acc + item.quantityRemaining,
        0
    )

    const totalValue = data.reduce(
        (acc: number, item: any) =>
            acc + item.quantityRemaining * item.unitCost,
        0
    )

    const deliveryMen = new Set(
        data.map((i: any) => i.deliveryManId)
    ).size

    return (
        <div className="grid gap-4 md:grid-cols-3">

            <Card className="p-5">
                <p className="text-sm text-muted-foreground">
                    Unidades com entregadores
                </p>

                <p className="text-2xl font-bold">
                    {totalUnits}
                </p>
            </Card>

            <Card className="p-5">
                <p className="text-sm text-muted-foreground">
                    Valor consignado
                </p>

                <p className="text-2xl font-bold">
                    {totalValue.toLocaleString()} kz
                </p>
            </Card>

            <Card className="p-5">
                <p className="text-sm text-muted-foreground">
                    Entregadores activos
                </p>

                <p className="text-2xl font-bold">
                    {deliveryMen}
                </p>
            </Card>

        </div>
    )
}