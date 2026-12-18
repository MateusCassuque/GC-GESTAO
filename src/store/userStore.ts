// src/stores/useUserStore.ts
import { create } from 'zustand'
import { ICreateUserResult, IUser, IUserAuth, userlogin, userRegister } from '@/types'
import { userCreate, userIndex, deleteUser, updateUser } from '@/db/user/userService'
import { toast } from 'sonner'
import { authLoad, login } from '@/db/user/authService'
import { signOut } from 'next-auth/react'

interface UserState {
  users: IUser[]
  currentUser: Omit<IUserAuth, 'password'> | null
  FindedUser: IUserAuth | null
  loading: boolean
  internalLoading: boolean
  reloading: boolean
  error: string | null
  clearError: () => void
  createUser: (formData: Omit<userRegister, 'id'>) => Promise<ICreateUserResult | void>
  loginUser: (user: Omit<userlogin, 'id'>) => Promise<void>
  authenticateUser: (isReload?: boolean) => Promise<void>
  // fetchUserById: (id: string) => Promise<void>
  fetchUsers: () => Promise<void>
  updateUser: (user: IUser) => Promise<void>
  deleteUser: (id: string) => Promise<void>
}

export const useUserStore = create<UserState>((set) => ({
  users: [],
  error: null,
  loading: false,
  reloading: false,
  internalLoading: false,
  currentUser: null,
  FindedUser: null,

  // Limpar erro
  clearError: () => set({ error: null }),

  // Criar usuário
  createUser: async (formData) => {
    set({ loading: true, error: null })
    try {
      const result = await userCreate(formData)
      if (result instanceof Error) {
        set({ error: result.message })
        toast.error(result.message || 'Erro ao criar conta.', { position: 'top-center' })
      } else {
        if (result.emailSent) {
          toast.success('Conta criada! Enviámos um email de confirmação.', { position: 'top-center' })
        } else {
          toast.warning('Conta criada, mas não foi possível enviar o email de confirmação.', {
            position: 'top-center',
          })
        }
        set({ loading: false })
        return result
      }
    } catch (error) {
      set({ error: (error as { message: string }).message || 'Erro desconhecido' })
      toast.error('Erro ao criar conta', { position: 'top-center' })
    } finally {
      set({ loading: false })
    }
  },

  // Fazer login
  loginUser: async (user) => {
    set({ loading: true, error: null })
    try {
      const result = await login(user)
      if (result instanceof Error) {
        toast.error('erro ao efectuar o login, tente de nova', { position: 'top-center' })
      } else {
        // set({ currentUser: result })
        toast.success('Login realizado com sucesso!', { position: 'top-center' })
      }
    } catch (error) {
      set({ error: (error as { message: string }).message || 'Erro desconhecido' })
      toast.error(`Erro ao fazer login`, { position: 'top-center' })
    } finally {
      set({ loading: false })
    }
  },

  // Autenticar usuário
  authenticateUser: async (isReload) => {
    isReload ? set({ reloading: true, error: null }) : set({ loading: true, error: null })
    try {
      const result = await authLoad()
      if (result instanceof Error) {
        toast.error('Erro ao autenticar usuário')
        signOut()
      } else {
        set({ currentUser: result })
      }
    } catch (error) {
      set({ error: (error as { message: string }).message || 'Erro desconhecido' })
      toast.error('Erro ao autenticar usuário, tenta novamente se o problema percistir, limpa o cache', { position: 'top-center' })
    } finally {
      isReload ? set({ reloading: false, error: null }) : set({ loading: false, error: null })
    }
  },

  // Buscar usuário por ID
  // fetchUserById: async (id) => {
  //   set({ loading: true })
  //   try {
  //     const result = await ShowUser(id)
  //     if (result instanceof Error) {
  //       toast.error(result.message)
  //       return
  //     } else {
  //       set({ FindedUser: result })
  //       return
  //     }
  //   } catch (error) {
  //     toast.error('Erro ao buscar usuário')
  //   } finally {
  //     set({ loading: false })
  //   }
  // },

  // Listar usuários
  fetchUsers: async () => {
    try {
      set({ internalLoading: true })
      const result = await userIndex()

      if (!(result instanceof Error)) {
        return set({ users: result })
      }
      return
    } catch (error) {
      set({ error: (error as { message: string }).message || 'Erro desconhecido' })
      console.log(error)
      toast.error('Erro ao listar usuários', { position: 'top-center' })
      return
    } finally {
      set({ internalLoading: false })
    }
  },

  // Atualizar usuário
  updateUser: async (user) => {
    set({ loading: true, error: null })
    try {
      const result = await updateUser(user)
      if (result instanceof Error) {
        toast.error('Erro ao atualizar Perfil')
      } else {
        toast.success('Usuário atualizado com sucesso!', { position: 'top-center' })
      }
    } catch (error) {
      toast.error('Erro ao atualizar usuário', { position: 'top-center' })
    } finally {
      set({ loading: false })
    }
  },

  // Excluir usuário
  deleteUser: async (id) => {
    set({ loading: true, error: null })
    try {
      const result = await deleteUser(id)
      if (result instanceof Error) {
        toast.error(result.message)
      } else {
        set((state) => ({ users: state.users.filter((u) => u.id !== id) }))
        toast.success('Usuário excluído com sucesso!', { position: 'top-center' })
      }
    } catch (error) {
      set({ error: (error as { message: string }).message || 'Erro desconhecido' })
      toast.error('Erro ao excluir usuário', { position: 'top-center' })
    } finally {
      set({ loading: false })
    }
  },
}))