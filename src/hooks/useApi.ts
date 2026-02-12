

export const useAPI = {
    get: async (url: string) => {
        const get = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
        })
        if (get.ok) {
            const response = await get.json()
            return { response }
        } else {
            // `${get.status == 404 ? 'Rota não encontrado ❌' : get.status == 401 ? 'Não autorizado ❌' : get.statusText}`
            return { status: get.status }
        }
    },

    post: async (url: string, data: any) => {
        const get = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: data,
        })

        if (get.ok) {
            const response = await get.json()
            return response
        } else {
            return { status: get.status }
        }
        // `${get.status == 404 ? 'Rota não encontrado ❌' : get.status == 401 ? 'Não autorizado ❌' : get.statusText}`
    }
}