import { NextApiRequest, NextApiResponse } from 'next'
import * as storeActions from '@/db'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    try {
        if (req.method === 'GET') {
            const stores = await storeActions.listStores()
            return res.status(200).json(stores)
        }
        if (req.method === 'POST') {
            const store = await storeActions.createStore(req.body)
            return res.status(201).json(store)
        }
        return res.status(405).end()
    } catch (err: any) {
        return res.status(400).json({ error: err.message })
    }
}