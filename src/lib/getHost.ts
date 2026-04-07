import { headers } from "next/headers"

export async function getTenant() {
    const host = (await headers()).get("host") || ""
    const isVercel = host.split('.').includes('gc-gestao')
    const isLocal = host.split('.').includes('localhost:3000')

    return isVercel ? 'app' : isLocal ? 'local' : 'store'
}