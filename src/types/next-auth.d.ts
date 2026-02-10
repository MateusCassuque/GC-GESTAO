// next-auth.d.ts
import { UserRole, UserStatus } from "@prisma/client"
import NextAuth from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      role: UserRole
      status: UserStatus
      email: string
      name?: string | null
      image?: string | null
    }
  }

  interface User {
    id: string
    role: UserRole
    status: UserStatus
  }

  interface JWT {
    id: string
    role: UserRole
    status: UserStatus
  }
}
