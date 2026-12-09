interface Props {
    product: {
        name: string
        price: number | null
        productImages: {
            id: string
            fileId: string
            productid: string
            url: string
            position: number
        }[]
    }
}

function formatKz(value: number | null) {
    if (!value) return '—'
    return new Intl.NumberFormat('pt-AO').format(value) + ' Kz'
}

export const ImageOg = ({ product }: Props) => {
    const image = product.productImages?.[0]?.url || 'https://tudo-aqui.shop/images/kshop-mark.png'

    const price = product.price ?? 0
    const oldPrice = price * 1.3 // simula desconto
    const discount = Math.round(((oldPrice - price) / oldPrice) * 100)

    return (
        <div
            style={{
                width: '1200px',
                height: '630px',
                display: 'flex',
                background:
                    'linear-gradient(135deg, #0f172a, #1e293b, #020617)',
                color: '#fff',
                fontFamily: 'sans-serif',
                padding: '60px',
                boxSizing: 'border-box'
            }}
        >
            {/* LEFT */}
            <div
                style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                }}
            >
                {/* LOGO */}
                <div style={{ fontSize: 30, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ color: '#22b8ff' }}>K</span>
                    <span>Shop</span>
                </div>

                {/* CONTENT */}
                <div>
                    <div
                        style={{
                            fontSize: 64,
                            fontWeight: 'bold',
                            lineHeight: 1.1,
                            marginBottom: 20
                        }}
                    >
                        {product.name.length > 40
                            ? product.name.slice(0, 40) + '...'
                            : product.name}
                    </div>

                    {/* PRICE */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                        <span
                            style={{
                                fontSize: 56,
                                fontWeight: 'bold',
                                color: '#22c55e'
                            }}
                        >
                            {formatKz(price)}
                        </span>

                        <span
                            style={{
                                fontSize: 32,
                                textDecoration: 'line-through',
                                opacity: 0.6
                            }}
                        >
                            {formatKz(oldPrice)}
                        </span>
                    </div>

                    {/* BADGE */}
                    <div
                        style={{
                            marginTop: 20,
                            background: '#ef4444',
                            padding: '10px 20px',
                            borderRadius: 20,
                            fontSize: 28,
                            fontWeight: 'bold',
                            display: 'block'
                        }}
                    >
                        🔥 {discount}% OFF
                    </div>
                </div>

                {/* CTA */}
                <div
                    style={{
                        fontSize: 28,
                        opacity: 0.8
                    }}
                >
                    Compra agora antes que acabe 🚀
                </div>
            </div>

            {/* RIGHT */}
            <div
                style={{
                    flex: 1,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center'
                }}
            >
                <img
                    src={image}
                    style={{
                        width: 500,
                        height: 500,
                        objectFit: 'contain'
                    }}
                />
            </div>
        </div>
    )
}