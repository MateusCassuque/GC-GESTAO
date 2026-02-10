'use client'

import { usePropostaStore } from '@/store/propostaStore'
import { useEffect } from 'react'
import { PropostaList } from '@/components/perfis'
import { useUserStore } from '@/store'
import { LogoLoading } from '@/components/layout'

export default function ProposalsPage() {
  const { currentUser } = useUserStore()
  const { externalLoading, userPropostas, getUserProposta } = usePropostaStore()

  useEffect(() => {
    getUserProposta(currentUser?.pessoa?.id || '')
  }, [getUserProposta, currentUser])

  if (externalLoading) {
    return <LogoLoading />
  }

  return (
    <PropostaList propostas={userPropostas} isOwner />
  )
}
