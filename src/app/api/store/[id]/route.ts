import { NextApiRequest, NextApiResponse } from 'next'
import * as storeActions from '@/db'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const { id } = req.query
    try {
        if (req.method === 'GET') {
            const store = await storeActions.getStoreById(id as string)
            return res.status(200).json(store)
        }
        if (req.method === 'PUT') {
            const updated = await storeActions.updateStore(id as string, req.body)
            return res.status(200).json(updated)
        }
        if (req.method === 'DELETE') {
            const deleted = await storeActions.disableStore(id as string)
            return res.status(200).json(deleted)
        }
        return res.status(405).end()
    } catch (err: any) {
        return res.status(400).json({ error: err.message })
    }
}