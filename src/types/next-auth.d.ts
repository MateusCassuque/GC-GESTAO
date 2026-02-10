// next-auth.d.ts
import NextAuth from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      role: string
      status: string
      email: string
      name?: string | null
      image?: string | null
    }
  }

  interface User {
    id: string
    role: string
    status: string
  }

  interface JWT {
    id: string
    role: string
    status: string
  }
}
