'use client'

import { useEffect, useState } from 'react'
import { useGrafyc } from '@/store'
import { Button } from '../ui/button'
import { Eye, EyeClosed, Loader2, Text } from 'lucide-react'
import { InputWithIcon } from '../lib'
import { Progress } from '../ui/progress'
import { Badge } from '../ui/badge'
import Link from 'next/link'
import { GraphycProject } from './projetGraphyc'


export const ProjetosCard = () => {
  const [filter, setFilter] = useState<string | null>(null)
  const [name, setName] = useState<string | null>(null)
  const [showData, setshowData] = useState<boolean>(false)
  const { fetchProjetos, projetos, loading, dataProjetoGraphyc } = useGrafyc()

  const meta = 10000
  const valor = (projetos.length * 100) / meta

  useEffect(() => {
    fetchProjetos()
  }, [])

  const categoria = new Set(
    projetos.flatMap((p) => p.categoria || [])
  )

  const filteredProjects = filter
    ? projetos.filter((p) => p.categoria?.name.includes(filter) && p.titulo.toUpperCase().includes(name?.toUpperCase() || ''))
    : projetos.filter((p) => p.titulo.toUpperCase().includes(name?.toUpperCase() || ''))

  return (
    <>
      {loading ? (
        <div className="flex items-center justify-center w-full h-screen">
          <Loader2 className="w-32 h-32 text-primary animate-spin" />
        </div>
      ) :
        <div className="rounded-xl shadow-lg bg-card px-6 mb-15">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">
              {!filter ? 'Projetos' : filter} ({filteredProjects.length})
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
                  {[...categoria].map((skill) => (
                    <option key={skill.id} value={skill.name}>
                      {skill.name}
                    </option>
                  ))}
                </select>
              </div>

              {filteredProjects.length === 0 && (
                <p className="text-sm text-zinc-500">Nenhum freelancer com esta categoria.</p>
              )}

              <ul className="space-y-4 max-h-[350px] overflow-auto p-5">
                {filteredProjects.map((projeto) => (
                  <li
                    key={projeto.id}
                    className="flex items-center gap-4 border-b pb-3 border-zinc-200 dark:border-zinc-700"
                  >
                    {/* <Image
                      src={projeto.imagem || '/images/mossa.jpg'}
                      alt={projeto.titulo}
                      width={42}
                      height={42}
                      className="rounded-full"
                    /> */}
                    <Link href={`/projeto/${projeto.id}/proposals`}>
                      <Badge className='rounded-full w-10 h-10' variant={'secondary'}>{projeto.Proposal.length}</Badge>
                    </Link>
                    <div className="flex-1">
                      <p className="font-medium text-zinc-800 dark:text-zinc-100">
                        {projeto.titulo}
                      </p>
                      <p className="text-sm text-zinc-400 my-1">{projeto.user?.name}</p>

                      <p className="text-xs text-zinc-500 italic">
                        {projeto.updatedAt.toLocaleDateString('AOA', {
                          month: 'long',
                          year: 'numeric',
                          day: 'numeric',
                          hour: 'numeric',
                          minute: 'numeric'
                        })}
                        {/* {formatDistanceToNow(new Date(projeto.joinedAt), { addSuffix: false, locale: pt })} */}
                      </p>
                      {/* <div className="flex flex-wrap gap-1 mt-1">
                      {projeto.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-[10px] px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div> */}
                    </div>
                    <div className="flex gap-2">
                      <button
                        className="text-xs px-2 py-1 bg-primary text-white rounded-md"
                        onClick={() => window.location.href = `/projeto/${projeto.id}`}
                      >
                        Ver Projeto
                      </button>

                      {/* <button
                  className="text-xs px-2 py-1 border text-zinc-700 dark:text-white rounded-md"
                  onClick={() => console.log('Abrir chat com', projeto.name)}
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
                Estamos a {valor} % da meta de {meta.toLocaleString('AOA')}
              </p>

              <GraphycProject data={dataProjetoGraphyc} />
            </div>
          }

        </div>
      }
    </>
  )
}