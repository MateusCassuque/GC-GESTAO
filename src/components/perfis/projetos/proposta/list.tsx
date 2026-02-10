'use client'

import { Card, CardContent, } from '@/components/ui/card'
import { useUserStore, usePropostaStore } from '@/store'
import { ConfirmJobModal } from '@/components/shared'
import { PenLine } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PropostaShow } from '@/types'
import { LogoLoading } from '@/components/layout'
import { formatDistanceToNow } from 'date-fns'
import { pt } from 'date-fns/locale/pt'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'


interface iPropostaList {
  propostas: PropostaShow[]
  isOwner?: boolean
}


export const PropostaList: React.FC<iPropostaList> = ({ propostas, isOwner }) => {
  const { externalLoading, confirmeJob } = usePropostaStore()
  const [open, setOpen] = useState(false)
  const { currentUser } = useUserStore()
  const rota = useRouter()

  if (externalLoading) {
    return <LogoLoading />
  }

  return (
    <>
      <h2 className="text-md mb-10 sm:text-2xl font-bold p-5">{`Propostas ${!isOwner ? 'Recebidas' : 'Enviadas'}`}</h2>

      <div className={`max-w-4xl mx-auto p-3 space-y-6 mb-20 ${open ? 'blur-xs' : ''}`}>
        {propostas.length === 0 && (
          <>
            {!isOwner ? <p className="text-muted-foreground">Nenhuma proposta recebida ainda.</p> : <p className="text-muted-foreground">Nenhuma proposta enviada ainda.</p>}
          </>
        )}

        {propostas.map((proposal) => (
          <Card key={proposal.id}>
            {(proposal.projeto?.status == 'SELECTED' && proposal.status == 'SELECTED') ?
              <CardContent className="p-6 space-y-3">
                <h3 className="font-semibold text-primary">
                  <Link href={`/projeto/${proposal.projectId}`}>
                    {proposal.projeto.titulo}
                  </Link>
                </h3>
                <p className="text-md text-muted-foreground">
                  {proposal.orcamento?.toLocaleString()} Kz
                </p>

                <Button className="w-full" onClick={() => setOpen(true)}>
                  Confirmar trabalho
                </Button>

                <ConfirmJobModal
                  open={open}
                  balance={currentUser?.balance ? currentUser.balance : 0}
                  budget={proposal.orcamento}
                  onClose={() => { setOpen(!open) }}
                  onConfirm={async () => {
                    const response = await confirmeJob(proposal)
                    if (response) rota.replace(`/projeto/jobs/${response}`)
                  }}
                  projectTitle={proposal.projeto.titulo}
                  key={proposal.id}
                />
              </CardContent> :
              <CardContent className="p-4 space-y-2">
                <div className="sm:flex justify-between">
                  <Button asChild variant={'link'} className='m-0 p-0' >
                    <Link href={isOwner ? `/projeto/${proposal.projectId}` : `/perfil/${proposal.freelancer?.link || ''}`}>
                      {isOwner
                        ? <span className='font-bold'>Job: {proposal.projeto?.titulo}</span>
                        : <span className='font-bold'>Freelancer: {proposal.freelancer?.nome}</span>
                      }
                    </Link>
                  </Button>

                  <p className='text-muted-foreground'>
                    Enviada <span>{formatDistanceToNow(proposal.createdAt, { locale: pt, addSuffix: true, includeSeconds: true })}</span>
                  </p>
                </div>


                <p>{!isOwner ? `${proposal.message.substring(0, 75)}${proposal.message.length > 75 ? '...' : ''}` : proposal.message}</p>

                <div className="flex justify-between">
                  <p><strong className='text-primary'>Aceito:</strong> {proposal.orcamento.toLocaleString('AOA', {
                    style: 'currency', currency: 'AOA',
                  })}</p>

                  <p>
                    <Badge variant={
                      proposal.status === 'ACCEPTED' ? 'default' :
                        proposal.status === 'REJECTED' ? 'destructive' :
                          'secondary'
                    } className='text-right'>
                      {
                        proposal.status === 'ACCEPTED' ? 'Aceite'.toUpperCase() :
                          proposal.status === 'REJECTED' ? 'Rejeitado'.toUpperCase() :
                            proposal.status === 'SELECTED' ? 'Selecionado'.toUpperCase() :
                              'Pendente'.toUpperCase()
                      }
                    </Badge>
                  </p>
                </div>

                {!isOwner
                  ? propostas.filter(prop => prop.status == 'ACCEPTED').length ? undefined :
                    <div className="mt-4 flex justify-between">
                      <Button asChild variant={'outline'}>
                        <Link href={`/projeto/proposals/${proposal.id}/accept`}>Responder</Link>
                      </Button>
                    </div>
                  : (proposal.projeto?.status == 'OPEN')
                    ? <div className="mt-4 flex justify-between">
                      <Button asChild variant={'outline'} className='flex justify-between'>
                        <Link href={`/projeto/proposals/${proposal.id}/edit`}>
                          Editar
                          <PenLine />
                        </Link>
                      </Button>
                    </div>
                    : (undefined)
                }
              </CardContent>
            }
          </Card>
        ))}
      </div>
    </>
  )
}
