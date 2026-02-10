'use client'

import { Card, CardContent, } from '@/components/ui/card'
import { usePropostaStore } from '@/store/propostaStore'
import { Loader2, PenLine } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { PropostaShow } from '@/types'
import { useUserStore } from '@/store'
import { useEffect } from 'react'
import { useFreelaStore } from '@/store/freelaStore'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import Image from 'next/image'


interface iPropostaList {
  myFreelas: PropostaShow[]
}


export const ListFreelas: React.FC<iPropostaList> = ({ myFreelas }) => {
  const { externalLoading } = useFreelaStore()


  if (externalLoading) {
    return <div className="flex items-center justify-center w-full h-screen" >
      <Loader2 className="w-32 h-32 text-primary animate-spin" />
    </div>
  }

  return (
    <>
      <h1 className="text-md sm:text-2xl font-bold text-center bg-card p-5 mb-20 shadow-xl"> F R E E L A N C E R S </h1>

      <div className="flex space-x-6 mx-4">
        {myFreelas.length === 0 && (
          <>
            <div className="flex items-center justify-center min-h-[550px]">
              <p className="text-muted-foreground">Nenhuma Freelancer Contratado ainda.</p>
            </div>
          </>
        )}

        {myFreelas.map((proposal) => (
          <div
            className={`p-3 rounded-3xl border flex flex-col gap-2 bg-muted/50 w-lg`}
          >
            <div className="flex items-center gap-2">
              <Image
                src={proposal?.freelancer?.image ? proposal.freelancer.image : "/images/favicon4.png"}
                alt="avatar"
                width={28}
                height={28}
                className="rounded-full border"
              />
              <div className="text-xs text-muted-foreground font-medium">
                <Button asChild variant={'link'} className='m-0 p-0' >
                  <Link href={`/perfil/${proposal.freelancerId}`}>
                    <span className='font-bold'>{proposal.freelancer?.nome}</span>
                  </Link>
                </Button>
              </div>
            </div>

            <div className="">{proposal.projeto?.titulo}</div>

            <div className="text-sm text-muted-foreground mt-1 text-right">
              {new Date(proposal.createdAt || new Date()).toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}