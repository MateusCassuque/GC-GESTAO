'use client'

import { Card, CardContent, } from '@/components/ui/card'
import { usePropostaStore } from '@/store/propostaStore'
import { Loader2, MessageCircleMore, Pause, PauseCircle, PenLine, PlayCircleIcon, Search, Settings, StopCircle } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { JobContractShow } from '@/types'
import { useJobContractStore } from '@/store'
import { useMediaQuery } from 'usehooks-ts'
import { useRouter } from 'next/navigation'
import { Progress } from '@/components/ui/progress'
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { motion } from 'framer-motion'
interface iPropostaList {
  myJobs: JobContractShow[]
  isOwner?: boolean
}


export const ListJobs: React.FC<iPropostaList> = ({ myJobs }) => {
  const moble = useMediaQuery('(max-width: 425px)')
  const [count, setCount] = useState(0)
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState("ONGOING")

  // if (Externalloading) {
  //   return <div className="flex items-center justify-center w-full h-screen" >
  //     <Loader2 className="w-32 h-32 text-primary animate-spin" />
  //   </div>
  // }

  const handleCount = (value: number) => {
    setInterval(() => {
      setCount(count => count + value)
    }, 500)
  }

  const propriedadesFiltradas = myJobs.filter(
    (job) =>
      job.status === status &&
      (job.project.titulo.toLowerCase().includes(search.toLowerCase()) ||
        job.freelancer.name.toLowerCase().includes(search.toLowerCase()) ||
        job.client.name.toLowerCase().includes(search.toLowerCase()))

  )
  return (
    <div className="p-6 space-y-6 mt-10">
      {count ? <Progress value={count} /> : undefined}

      <h1 className="text-md sm:text-2xl font-bold px-5"> Trabalhos </h1>
      {/* Barra de pesquisa */}
      <div className="relative w-full max-w-md">
        <Search className="absolute left-2 top-2.5 text-muted-foreground" size={18} />
        <Input
          placeholder="Pesquisar Jobs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-8"
        />
      </div>



      <div className="sm:flex  sm:space-x-6 not-sm:space-y-6 mb-24">
        {myJobs.length === 0 && (
          <>
            <div className="flex items-center justify-center min-h-[550px]">
              <p className="text-muted-foreground">Nenhum Trabalho disponível ainda.</p>
            </div>
          </>
        )}

        {/* Tabs */}
        <Tabs defaultValue="ONGOING" onValueChange={setStatus}>
          <TabsList className="grid grid-cols-2 sm:grid-cols-4 w-full not-sm:h-16 max-w-md">
            <TabsTrigger value="ONGOING">EM_CURSO</TabsTrigger>
            <TabsTrigger value="AWAIT">PENDENTE</TabsTrigger>
            <TabsTrigger value="PAUSED">PAUSADO</TabsTrigger>
            <TabsTrigger value="COMPLETED">FINALIZADO</TabsTrigger>
          </TabsList>

          <TabsContent value={status} className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mt-6">
            {propriedadesFiltradas.length > 0 ? (
              propriedadesFiltradas.map((job) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card key={job.id} className='max-w-xl sm:w-[350px]'>
                    <CardContent className="p-4 space-y-2">

                      <Button asChild variant={'ghost'} className='m-0 p-0'>
                        <Link href={`/projeto/${job.projectId}`}>
                          <span className='font-medium text-lg'>{job.project.titulo}</span>
                        </Link>
                      </Button>

                      <p className='text-muted-foreground text-sm'>
                        <span>{new Date(job.createdAt || '').toLocaleDateString('AOA', {
                          year: 'numeric',
                          month: 'long',
                          weekday: 'long',
                          day: '2-digit'
                        })}</span>
                      </p>

                      {/* <Button asChild variant={'ghost'} className='m-0 p-0' >
                        <Link href={isOwner ? `/perfil/${job.client.id}` : `/perfil/${job.freelancerId}`}>
                          {isOwner
                            ? <p className='font-extralight text-lg'><span className="font-medium">Cliente:</span> {job.client.name}</p>
                            : <p className='font-extralight text-lg'><span className="font-medium">Freelancer</span>: {job.freelancer.name}</p>
                          }
                        </Link>
                      </Button> */}



                      {/* <p>{job.project.descricao}</p> */}

                      <div className={`${moble ? undefined : ''}`}>
                        {/* <p className='font-extralight'><strong className='font-medium'>Valor Acordado: </strong> {job.agreedAmount.toLocaleString('AOA', {
                          style: 'currency', currency: 'AOA',
                        })}</p> */}

                        <p className='m-2'>
                          <Badge variant={
                            job.status === 'COMPLETED' ? 'default' :
                              job.status === 'PAUSED' ? 'destructive' :
                                'secondary'
                          } className='text-right'>
                            {
                              job.status === 'COMPLETED' ? 'Completado'.toUpperCase() :
                                job.status === 'ONGOING' ? 'Em Andamento'.toUpperCase() :
                                  job.status === 'AWAIT' ? 'Esperando confirmação'.toUpperCase() : 'Pausado'.toUpperCase()
                            }
                          </Badge>
                        </p>
                      </div>

                      <div className="mt-4 flex justify-center gap-6 items-center">
                        <Button asChild variant={'secondary'} >
                          <Link href={`/projeto/jobs/${job.id}`}>
                            Ver Contrato
                            <Settings />
                          </Link>
                        </Button>

                        {job.status != 'COMPLETED' ?
                          <Button asChild variant={'outline'} size={'icon'} >
                            <Link href={`/projeto/jobs/${job.id}/chat`}>
                              <MessageCircleMore />
                            </Link>
                          </Button>
                          : undefined}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))
            ) : (
              <p className="text-muted-foreground">Nenhum Job encontrado.</p>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}