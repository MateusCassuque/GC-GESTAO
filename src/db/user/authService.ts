// src/actions/userActions.ts
'use server'

import { IUser, IUserAuth, userlogin } from "@/types"
import { revalidatePath } from "next/cache"
import { auth } from '@/lib/auth'
import { prisma } from "@/lib/prisma"
import { CriptPassword } from "@/lib/criptPass"



export async function getAuthenticatedEmail(): Promise<string> {
  const session = await auth()

  if (!session?.user?.email) {
    throw new Error("Usuário não autenticado.")
  }

  return session.user.email
}


export async function authLoad(): Promise<Omit<IUserAuth, 'password'> | Error> {
  try {
    const email = await getAuthenticatedEmail()

    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        store: {
          include: {
            balances: true,
            transactions: true,
            subscriptions: { include: { plan: true } },
            payments: true,
          },
        },
        customer: true,
        deliveryMan: true,
      },
    })

    if (!user) {
      return new Error("Conta não existe.")
    }

    const defaultPass = CriptPassword('tudoAqui123#')
    const isDefault = defaultPass === user.password


    revalidatePath("/")

    return {
      isDefault,
      ...user,
    }
  } catch (error) {
    return new Error(
      (error as Error).message || "Erro ao autenticar usuário"
    )
  }
}


// Função para fazer login
export async function login(user: Omit<userlogin, 'id'>): Promise<IUser | Error> {
  try {
    const email = user.email.trim().toLowerCase()
    const userFinded = await prisma.user.findUnique({
      where: { email },
    })

    if (!userFinded) {
      return new Error('Conta não existe.')
    }

    const passwordHash = CriptPassword(user?.password || '')
    if (userFinded.password !== passwordHash) {
      return new Error('Palavra-passe errada.')
    }

    if (!userFinded.emailVerified) {
      // Contas novas têm sempre um token de confirmação pendente enquanto não
      // verificam o email. Contas antigas (anteriores à confirmação por email)
      // não têm token e continuam a poder iniciar sessão.
      const pendingVerification = await prisma.verificationToken.findFirst({
        where: { identifier: email },
        select: { token: true },
      })

      if (pendingVerification) {
        return new Error('EMAIL_NOT_VERIFIED')
      }
    }

    // await prisma.userActivity.upsert({
    //   where: { userId: userFinded.id },
    //   create: { userId: userFinded.id },
    //   update: { lastActive: new Date() },
    // })

    revalidatePath('/')
    return userFinded
  } catch (error) {
    return new Error((error as { message: string }).message || 'Erro ao fazer login')
  }
}

// "prisma": {
//   "seed": "ts-node --esm prisma/seed.ts"
// },