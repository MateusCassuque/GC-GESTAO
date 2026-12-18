import NextAuth, { CredentialsSignin } from "next-auth"
import Credentials from "next-auth/providers/credentials"
import Google from "next-auth/providers/google"

import { PrismaAdapter } from "@next-auth/prisma-adapter"

import { login } from "@/db/user/authService"
import { prisma } from "./prisma"
import { UserRole, UserStatus } from "@prisma/client"

class EmailNotVerifiedSignin extends CredentialsSignin {
  code = "email_not_verified"
}

const AuthAdapter = PrismaAdapter(prisma)

export const {
  handlers,
  auth,
  signIn,
  signOut,
} = NextAuth({
  debug: process.env.NODE_ENV === "development",

  pages: {
    signIn: "/entrar",
    signOut: "/entrar",
    error: "/entrar",
    newUser: "/confirmacao",
  },

  adapter: AuthAdapter,

  session: {
    strategy: "jwt",
    maxAge: 7 * 24 * 60 * 60,
  },

  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        if (
          typeof credentials?.email !== 'string' ||
          typeof credentials?.password !== 'string'
        ) {
          return null
        }

        const authLogin = await login({
          email: credentials.email,
          password: credentials.password,
        })

        if (authLogin instanceof Error) {
          if (authLogin.message === "EMAIL_NOT_VERIFIED") {
            throw new EmailNotVerifiedSignin()
          }
          return null
        }

        return authLogin
      },
    }),

    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),

    // GitHub({
    //   clientId: process.env.GITHUB_ID!,
    //   clientSecret: process.env.GITHUB_SECRET!,
    // }),

    // Email({
    //   server: process.env.EMAIL_SERVER!,
    //   from: process.env.EMAIL_FROM!,
    //   maxAge: 24 * 60 * 60,
    // }),
  ],
  callbacks: {
    jwt: async ({ token, user }) => {
      if (user) {
        token.id = user.id
        token.role = user.role
        token.status = user.status
      }
      return token
    },
    session: async ({ session, token }) => {
      if (session.user) {
        session.user.id = token.id as string
        session.user.role = token.role as UserRole
        session.user.status = token.status as UserStatus
      }
      return session
    }
  }

})
