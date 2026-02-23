// src/actions/userActions.ts
'use server'

import { IUser, IUserAuth, userlogin } from "@/types"
import { revalidatePath } from "next/cache"
import { auth } from '@/lib/auth'
import { prisma } from "@/lib/prisma"
import { CriptPassword } from "@/lib/criptPass"

// export async function mapUserToAuth(user: any): Promise<Omit<IUserAuth, 'password'> | Error> {
//   const pessoa = user.Profile?.[0]
//   const identidade = pessoa?.identidades?.[0]
//   const address = pessoa?.Address?.[0]

//   return {
//     id: user.id,
//     role: user.role,
//     status: user.status,
//     name: user.name,
//     email: user.email,
//     balance: user.balance,
//     image: user.image,
//     // password: user.password,
//     emailVerified: user.emailVerified,
//     createdAt: user.createdAt,
//     updatedAt: user.updatedAt,

//     pessoa: pessoa && {
//       id: pessoa.id,
//       nome: pessoa.nome,
//       Apelido: pessoa.Apelido,
//       genero: pessoa.genero,
//       pais: pessoa.pais,
//       telefone: pessoa.telefone,
//       bio: pessoa.bio,

//       identidade: identidade && {
//         id: identidade.id,
//         numero: identidade.numero,
//         tipo: identidade.tipo,
//       },

//       address: address && {
//         id: address.id,
//         rua: address.rua,
//         bairro: address.bairro,
//         comuna: address.comuna,
//         municipio: address.municipio,
//         provincia: address.provincia,
//         pais: address.pais,
//       },
//     },
//   }
// }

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
            transactions: true
          }
        },
      },
    })

    if (!user) {
      return new Error("Conta não existe.")
    }
    // console.table(user.Profile)

    revalidatePath("/")
    // const response = user

    // console.log('Auth User:')
    // console.table(response)

    return user
  } catch (error) {
    return new Error(
      (error as Error).message || "Erro ao autenticar usuário"
    )
  }
}


// Função para fazer login
export async function login(user: Omit<userlogin, 'id'>): Promise<IUser | Error> {
  try {
    const userFinded = await prisma.user.findUnique({
      where: { email: user.email.toLowerCase() },
    })

    if (!userFinded) {
      return new Error('Conta não existe.')
    }

    const passwordHash = CriptPassword(user?.password || '')
    if (userFinded.password !== passwordHash) {
      return new Error('Palavra-passe errada.')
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