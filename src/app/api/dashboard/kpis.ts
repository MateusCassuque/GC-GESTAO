import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
    // Simulação de dados reais, pode conectar ao DB
    const data = {
        pedidos: 1284,
        clientes: 312,
        receita: 4200000,
        taxaSucesso: 92
    }

    res.status(200).json(data)
}