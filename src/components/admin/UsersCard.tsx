'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

import { pt } from 'date-fns/locale/pt'
import { useUserStore } from '@/store'
import { Button } from '../ui/button'
import { Eye, EyeClosed, Loader2, Text } from 'lucide-react'
import { InputWithIcon } from '../lib'
import { Progress } from '../ui/progress'
import { GraphycUser } from './registerGraphycUser'
import Link from 'next/link'


export const UsersCard = () => {
  const [filter, setFilter] = useState<string | null>(null)
  const [name, setName] = useState<string | null>(null)
  const [showData, setshowData] = useState<boolean>(false)
  const { fetchUsers, users, internalLoading } = useUserStore()
  const valor = (users.length * 100) / 1000


  useEffect(() => {
    fetchUsers()
  }, [])

  const role = new Set(
    users.flatMap((u) => u.role || [])
  )

  const filteredUsers = filter
    ? users.filter((u) => u.role.includes(filter) && u.name.toUpperCase().includes(name?.toUpperCase() || ''))
    : users.filter((u) => u.name.toUpperCase().includes(name?.toUpperCase() || ''))

  return (
    <>
      {internalLoading ?
        (
          <div className="flex items-center justify-center w-full h-screen">
            <Loader2 className="w-32 h-32 text-primary animate-spin" />
          </div>
        ) :
        <div className="rounded-xl shadow-lg bg-card px-6 mb-15 mt-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">
              Total de {!filter ? 'usuário' : filter} ({filteredUsers.length})
            </h2>

            <Button
              size={'icon'}
              variant={'secondary'}
              className='m-4'
              onClick={(e) => {
                e.preventDefault()
                setshowData(!showData)
              }}>
              {showData ? <EyeClosed /> : <Eye />}
            </Button>
          </div>

          {showData
            ?
            <div className="">
              <div className="sm:flex mx-2 mb-8">
                <InputWithIcon icon={Text} not_edit placeholder='Filtrar por nome'
                  onChange={(e) => {
                    setName(e.target.value)
                  }} />

                <select
                  className="text-sm border border-zinc-300 rounded-md p-1 m-4 bg-card "
                  onChange={(e) =>
                    setFilter(e.target.value || null)
                  }
                >
                  <option value="">Todas as categorias</option>
                  {[...role].map((skill) => (
                    <option key={skill} value={skill}>
                      {skill}
                    </option>
                  ))}
                </select>
              </div>

              {filteredUsers.length === 0 && (
                <p className="text-sm text-zinc-500">Nenhum freelancer com esta categoria.</p>
              )}

              <ul className="space-y-4 max-h-[350px] overflow-auto">
                {filteredUsers.map((user) => (
                  <li
                    key={user.id}
                    className="flex items-center gap-4 border-b pb-3 border-zinc-200 dark:border-zinc-700"
                  >
                    <Image
                      src={user.image || '/images/mossa.jpg'}
                      alt={user.name}
                      width={42}
                      height={42}
                      className="rounded-full"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-zinc-800 dark:text-zinc-100">
                        {user.name}
                      </p>
                      <p className="text-xs text-zinc-500">{user.email}</p>
                      <p className="text-xs text-zinc-400 italic">
                        {user.role}
                        {/* {formatDistanceToNow(new Date(user.joinedAt), { addSuffix: false, locale: pt })} */}
                      </p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {/* {user.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-[10px] px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                >
                  {skill}
                </span>
              ))} */}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Link
                        className="text-xs px-2 py-1 bg-primary text-white rounded-md"
                        href={`/perfil/${user.id}`}
                      >
                        Ver Perfil
                      </Link>

                      {/* <button
                  className="text-xs px-2 py-1 border text-zinc-700 dark:text-white rounded-md"
                  onClick={() => console.log('Abrir chat com', user.name)}
                >
                  Mensagem
                </button> */}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            :
            <div className="">
              <Progress value={valor} />
              <p className='text-sm text-muted-foreground italic p-2'>
                Estamos a {valor} % da meta de 1 000
              </p>

              <GraphycUser />
            </div>
          }

        </div>
      }
    </>
  )
}