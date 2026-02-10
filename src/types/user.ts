
export interface IUser {
  id: string
  role: string
  status: string
  name: string
  email: string
  balance: number
  emailVerified: Date | null
  image: string | null
  password?: string | null
  createdAt: Date
  updatedAt: Date
}

export interface IUserAuth extends IUser {
  pessoa: {
    id: string
    nome: string
    Apelido: string
    genero: string
    pais: string
    telefone: string
    bio: string
    identidade: {
      id: string
      numero: string
      tipo: string
    }

    redes?: {
      tipo: string
      url: string
    }[]

    address: {
      id: number
      rua: string
      bairro: string
      comuna: string
      municipio: string
      provincia: string
      pais: string
    },

  } | null
}

export interface IUpdateUser {
  id: string
  name: string | null
  email: string
  image?: string
  role?: string
}

export interface userRegister {
  id: string
  name: string
  role: string
  email: string
  password: string
}

export interface userlogin {
  id: string
  email: string
  password: string
}
