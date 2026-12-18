'use server'

import { ICreateUserResult, IUser, userRegister } from "@/types"
import { UserRole } from "@prisma/client"
import { prisma } from "@/lib/prisma"
import { CriptPassword } from "@/lib/criptPass"
import { sendVerificationEmailToUser } from "./emailVerificationCore"

const PUBLIC_REGISTER_ROLES: UserRole[] = ["STORE_OWNER", "CUSTOMER"]

// Função para criar um usuário
export async function userCreate(formData: Omit<userRegister, 'id'>): Promise<ICreateUserResult | Error> {
  const email = formData.email?.trim().toLowerCase()
  const name = formData.name?.trim()
  const password = formData.password ?? ''

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return new Error('Indique um endereço de email válido.')
  }

  if (!name || name.length < 3) {
    return new Error('Indique o seu nome completo.')
  }

  if (
    password.length < 8 ||
    !/[A-Z]/.test(password) ||
    !/[a-z]/.test(password) ||
    !/[0-9]/.test(password) ||
    !/[^A-Za-z0-9]/.test(password)
  ) {
    return new Error('A palavra-passe não cumpre os requisitos de segurança.')
  }

  if (!PUBLIC_REGISTER_ROLES.includes(formData.role as UserRole)) {
    return new Error('Perfil de conta inválido.')
  }

  try {
    const existing = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    })

    if (existing) {
      return new Error('Já existe uma conta com este email. Tente iniciar sessão.')
    }

    const criptPass = CriptPassword(password)

    const newUser = await prisma.user.create({
      data: {
        email,
        password: criptPass,
        name,
        role: formData.role as UserRole,
        // status: formData.role.toLowerCase() as UserStatus,
      },
    })

    let emailSent = false
    try {
      const verification = await sendVerificationEmailToUser({
        email: newUser.email,
        name: newUser.name,
      })
      emailSent = verification.sent
      if (!verification.sent) {
        console.error('[auth] Email de confirmação não enviado:', verification.error)
      }
    } catch (mailError) {
      console.error('[auth] Erro inesperado ao enviar email de confirmação:', mailError)
    }

    return { id: newUser.id, emailSent }
  } catch (error) {
    console.log(error)
    if ((error as { code?: string }).code === 'P2002') {
      return new Error('Já existe uma conta com este email. Tente iniciar sessão.')
    }
    return new Error((error as { message: string }).message || 'Erro ao registar conta')
  }
}

// Função para buscar um usuário por ID
// export async function ShowUser(userId: string): Promise<IUserAuth | Error> {
//   try {
//     const userCompleto = await prisma.user.findUnique({
//       where: { id: userId },
//       include: {
//         Profile: {
//           include: {
//             identidades: true,
//             // funcoes: { orderBy: { updatedAt: "desc" }, select: { id: true, funcao: true } },
//             Address: { select: { id: true, rua: true, bairro: true, comuna: true, municipio: true, provincia: true, pais: true } },
//             UserSkill: {
//               select: {
//                 id: true,
//                 profileId: true,

//                 skill: {
//                   select: {
//                     id: true,
//                     name: true,
//                     categoryId: true,
//                     category: {
//                       select: {
//                         id: true,
//                         name: true
//                       }
//                     }
//                   },
//                 }
//               },
//             },
//             redesSociais: true,
//           }
//         }
//       },
//     })

//     if (!userCompleto) {
//       return new Error('Conta não existe.')
//     }

//     const pessoa = userCompleto.Profile[0]
//     const identidade = pessoa?.identidades.find((ind: any) => ind.tipo === 'NIF' || ind.tipo === 'PASSAPORTE')
//     // const ocupacao = pessoa?.funcoes[0]
//     const address = pessoa?.Address[0]
//     const userShow: IUserAuth = {
//       id: userCompleto.id,
//       role: userCompleto.role,
//       status: userCompleto.status,
//       name: userCompleto.name,
//       email: userCompleto.email,
//       balance: userCompleto.balance,
//       image: userCompleto.image,
//       password: userCompleto.password,
//       emailVerified: userCompleto.emailVerified,
//       updatedAt: userCompleto.updatedAt,
//       createdAt: userCompleto.createdAt,
//       pessoa: {
//         id: pessoa?.id || '',
//         nome: pessoa?.nome || '',
//         Apelido: pessoa?.Apelido || '',
//         genero: pessoa?.genero || '',
//         pais: pessoa?.pais || '',
//         telefone: pessoa?.telefone || '',
//         bio: pessoa?.bio || '',
//         identidade: {
//           id: identidade?.id || '',
//           numero: identidade?.numero || '',
//           tipo: identidade?.tipo || '',
//         },
//         redes: pessoa?.redesSociais || [],
//         address: {
//           id: address?.id || 0,
//           rua: address?.rua || '',
//           bairro: address?.bairro || '',
//           comuna: address?.comuna || '',
//           municipio: address?.municipio || '',
//           provincia: address?.provincia || '',
//           pais: address?.pais || '',
//         },

//         UserSkill: pessoa?.UserSkill,
//       },
//     }

//     // revalidatePath('/')
//     return userShow
//   } catch (error) {
//     return new Error((error as { message: string }).message || 'Erro ao buscar usuário')
//   }
// }

// Função para listar usuários
export async function userIndex(page = 1): Promise<IUser[] | Error> {
  try {
    const users = await prisma.user.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    })
    return users
  } catch (error) {
    return new Error((error as { message: string }).message || 'Erro ao buscar usuários')
  }
}

// Função para atualizar um usuário
export async function updateUser(user: IUser): Promise<string | Error> {
  try {
    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: {
        storeId: user.storeId || '',
        address: user.address || '',
        telefone: user.telefone || '',
        name: user.name || '',
        role: user.role as UserRole
      }
    })

    if (updatedUser) {
      return updatedUser.id
    }

    return new Error('Usuário não encontrado')
  } catch (error) {
    return new Error((error as { message: string }).message || 'Erro ao atualizar usuário')
  }
}

// Função para excluir um usuário
export async function deleteUser(id: string): Promise<string | Error> {
  try {
    const userDeleted = await prisma.user.delete({ where: { id } })
    return userDeleted.id
  } catch (error) {
    return new Error((error as { message: string }).message || 'Erro ao excluir usuário')
  }
}

// Função para excluir um usuário
export async function fixAdmin() {
  try {
    const password = CriptPassword('Massuque1#')
    const userAdmin = await prisma.user.upsert({
      where: { email: 'mateus.cassuque@kodeza.site' },
      create: {
        email: 'mateus.cassuque@kodeza.site',
        name: 'Mateus Francisco Licronha Cassuque',
        role: 'ADMIN',
        password: password
      },
      update: {
        email: 'mateus.cassuque@kodeza.site',
        name: 'Mateus Francisco Licronha Cassuque',
        role: 'ADMIN',
        password: password
      }
    })
    return { success: true, data: userAdmin.id }
  } catch (error) {
    return new Error((error as { message: string }).message || 'Erro ao criar usuário')
  }
}