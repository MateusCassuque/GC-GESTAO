

export const useAPI = {
    get: async (url: string) => {
        const get = await fetch(url)
        if (get.ok) {
            const response = await get.json()
            return response
        }else{
            
        }
    }
}