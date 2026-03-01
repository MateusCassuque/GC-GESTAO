'use client'


export default function LedgerList({ finance }: any) {

    return (
        <div
            className="rounded-xl border overflow-hidden  bg-card"
        >
            {/* {finance.transactions.map((item: any) => ( */}
            <div
                // key={item.id}
                className="flex justify-between items-center px-6 py-4 border-b last:border-none border"
            >
                <div>
                    <div className="text-sm font-medium">{'item.category'}</div>
                    <div className="text-xs text-muted-foreground">
                        {'item.date'}
                    </div>
                </div>

                <div className="text-sm font-semibold" >
                    {'item.amount.toLocaleString()'} Kz
                </div>
            </div>
            {/* ))} */}
        </div>
    )
}