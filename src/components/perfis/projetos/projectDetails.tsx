'use client'

import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { ProjectShow } from '@/types'
import { useUserStore } from '@/store'
import { FileWarning, PenLine } from 'lucide-react'
import { usePropostaStore } from '@/store/propostaStore'
import { useEffect, useState } from 'react'
import { formatDistanceToNow, compareAsc } from 'date-fns'
import { pt } from 'date-fns/locale/pt'
import Image from 'next/image'
interface Props {
  project: ProjectShow
}

export default function ProjectDetails({ project }: Props) {
  const { currentUser } = useUserStore()
  const { propostas, getProposta, loading } = usePropostaStore()
  const [enviado, setEnviado] = useState(false)
  const isOwner = currentUser?.pessoa?.id === project.profileId

  useEffect(() => {
    getProposta(project.id)
  }, [getProposta])

  useEffect(() => {
    if (propostas) {
      const proposta = propostas.find(prop => prop.freelancerId === currentUser?.pessoa?.id)
      setEnviado(proposta?.id ? true : false)
    }
  }, [propostas, getProposta])


  return (
    <>
      <h1 className="text-xl sm:text-2xl font-bold p-5 mb-10 "> JOB </h1>

      <div className="max-w-4xl mx-auto p-6 space-y-6 mb-20">
        <div className="flex w-full justify-between">
          <h1 className="text-md sm:text-2xl font-bold">{project.titulo.toUpperCase()}</h1>
          <p>
            <Badge variant={project.status == 'OPEN' || project.status == 'COMPLETED' ? 'default' : 'destructive'}> {project.status == 'OPEN' ? 'Aberto' : project.status == 'SELECTED' ? 'Aguardando Confirmação' : project.status} </Badge>
          </p>
        </div>

        <Card>
          <CardContent className="p-4 space-y-3">
            <div className="sm:flex justify-between text-sm text-muted-foreground">
              {!isOwner ? <p> <Link href={`/perfil/${project.user?.id}`}>Criado por {project.user?.name}</Link> </p> : undefined}
              <p>Atualizado {formatDistanceToNow(project.updatedAt, { locale: pt, addSuffix: true, includeSeconds: true })} </p>
            </div>


            {((project.status == 'OPEN' || project.status == 'CANCELLED')) ? <>
              <div className="relative h-56 w-full my-2">
                <Image
                  src={project.imagem || "/images/favicon1.png"}
                  alt={project.titulo}
                  fill
                  className="object-cover"
                />
              </div>

              <p className="">{project.descricao}</p>

              <div className="flex flex-wrap gap-2">
                {project.skills.map((skill: string, i: number) => (
                  <Badge key={i} variant="secondary">{skill}</Badge>
                ))}
              </div>

              <div className="sm:flex justify-between text-sm text-muted-foreground pt-2">
                {project?.orcamento ? < p className='mb-2' > <strong className='text-primary'>Orçamento:</strong> {project.orcamento.toLocaleString('AOA', {
                  currency: 'AOA', style: 'currency',
                })}</p> : undefined}
                {project?.tipoServico ? <p className='mb-2'><strong className='text-primary'>Tipo:</strong> {project.tipoServico}</p> : undefined}
                {project?.nivelDificuldade ? <p className='mb-2'><strong className='text-primary'>Dificuldade:</strong> {project.nivelDificuldade}</p> : undefined}
                {project?.prazoEntrega ? <p className='mb-2'><strong className='text-primary'>Prazo:</strong> {project.prazoEntrega?.toLocaleDateString()}</p> : undefined}
              </div>

              <div className="flex gap-4 pt-4">

                {compareAsc(project.prazoEntrega || 0, new Date()) == -1
                  ?
                  <Button variant={'destructive'} className='flex items-center justify-center space-x-2'>
                    Projecto Expirado
                    <FileWarning />
                  </Button>
                  :
                  <>
                    {!isOwner && !enviado && (project.status == 'OPEN') && !loading && (
                      <>
                        {currentUser?.role != 'ADMIN' && (
                          <Button asChild>
                            <Link href={`/projeto/${project.id}/apply`} className='flex items-center justify-center space-x-2'>
                              Candidatar-se
                              <PenLine />
                            </Link>
                          </Button>
                        )}
                      </>
                    )}
                  </>
                }

                {enviado && !loading ? (
                  <Button variant={'outline'} className='flex items-center justify-center space-x-2'>
                    Candidatura Enviada!
                    <PenLine />
                  </Button>
                ) : undefined}

                {isOwner && (
                  <>
                    <Button asChild variant="outline">
                      <Link href={`/projeto/${project.id}/proposals`}>
                        Ver Propostas ({propostas.length})
                      </Link>
                    </Button>

                    <Button asChild variant="secondary">
                      <Link href={`/settings/projetos/${project.id}`}>Editar</Link>
                    </Button>
                  </>
                )}
              </div>
            </> : <>
              <div className="w-full">
                <p>
                  <Badge variant={project.status == 'IN_PROGRESS' || project.status == 'SELECTED' ? 'secondary' : project.status == 'COMPLETED' ? 'default' : 'destructive'} className='text-xl'> {project.status == 'IN_PROGRESS' || project.status == 'SELECTED' ?
                    'Trabalho Em Andamento' : project.status == 'COMPLETED' ?
                      `Trabalho Finalizado` : `Trabalho Cancelado`}
                  </Badge>
                </p>

                {isOwner && (
                  <div className='mt-5 flex gap-4'>
                    <Button asChild variant="outline">
                      <Link href={`/projeto/${project.id}/proposals`}>
                        Ver Propostas ({propostas.length})
                      </Link>
                    </Button>
                  </div>
                )}
              </div>
            </>
            }


          </CardContent>
          <CardFooter>
            <span className='text-xs text-muted-foreground'>{new Date(project.createdAt).toLocaleDateString('AOA', {
              year: 'numeric',
              month: 'long',
              weekday: 'long',
              day: 'numeric',
              hour: 'numeric',
              minute: 'numeric',
            })}</span>

          </CardFooter>
        </Card>
      </div>
    </>
  )
}
