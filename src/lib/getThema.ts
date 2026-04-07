// lib/tenant.ts
import { headers } from "next/headers"

export async function  getTenantTheme() {
    const host = (await headers()).get('host')||''
    // .get("host") || ""

    // if (host.startsWith("admin.")) return "admin"
    // if (host.startsWith("app.")) return "app"
    // return "store"
    return host
}