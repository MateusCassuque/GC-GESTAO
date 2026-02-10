'use client'

import { useParams } from 'next/navigation'
import { usePropostaStore } from '@/store/propostaStore'
import { useEffect } from 'react'
import { Loader2 } from 'lucide-react'
import { PropostaList } from '@/components/perfis'
import { useFreelaStore, useUserStore } from '@/store'
import { ListFreelas } from '@/components/perfis/projetos/proposta/listFreelas'

export default function ProposalsPage() {
  const { currentUser } = useUserStore()
  const { getPropostasWithFreela, myFreelas } = useFreelaStore()

  useEffect(() => {
    getPropostasWithFreela(currentUser?.pessoa?.id || '')
  }, [getPropostasWithFreela, currentUser])

  return (
    <ListFreelas myFreelas={myFreelas} />
  )
}
