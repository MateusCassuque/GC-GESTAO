'use client'

interface props {
    product: {
        name: string;
        id: string;
        storeId: string;
        createdAt: Date;
        updatedAt: Date;
        type: string | null;
        description: string | null;
        isActive: boolean;
        price: number | null;
        stock: number;
        size: string | null;
        color: string | null;
        middleStock: number;
        slowStock: number;
        categoryId: string | null;

        productImages: {
            id: string;
            fileId: string;
            productid: string;
            url: string;
            position: number;
        }[];
    }
}
export const ImageOg: React.FC<props> = ({ product }) => {
    const image = product.productImages[0].url || '/placeholder.png'
    return (
        <div
            style={{
                width: '1200px',
                height: '630px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                background: true ? '#ff4d4f' : '#fff',
                color: true ? '#fff' : '#000',
                fontSize: 60,
                fontWeight: 'bold',
                textAlign: 'center',
                padding: '40px',
                boxSizing: 'border-box',
                position: 'relative'
            }
            }
        >
            <img
                src={image}
                width={400}
                height={400}
                style={{ objectFit: 'contain', marginBottom: '20px' }}
            />

            {product.name}
            <span style={{ fontSize: 50, marginTop: '20px' }}>
                ${product.price} {true ? '🔥 Promoção!' : ''}
            </span>

            {
                true && (
                    <div
                        style={
                            {
                                position: 'absolute',
                                top: 40,
                                right: 40,
                                backgroundColor: '#fff',
                                color: '#ff4d4f',
                                padding: '10px 20px',
                                fontSize: 36,
                                fontWeight: 'bold',
                                borderRadius: 20,
                                boxShadow: '0 0 10px rgba(0,0,0,0.3)'
                            }
                        }
                    >
                        {false ? `${product.price}% OFF` : 'OFERTA!'}
                    </div>
                )
            }
        </div>
    )
}