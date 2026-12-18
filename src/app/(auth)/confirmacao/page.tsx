import Confirmacao from "@/components/lib/confirmacao"

export const metadata = {
  title: 'Confirmação de registo',
  description: 'Confirme o seu registo na KShop e comece a vender online.',
}

interface ConfirmacaoPageProps {
  searchParams: Promise<{
    email?: string | string[]
    sent?: string | string[]
  }>
}

export default async function ConfirmacaoPage({
  searchParams,
}: ConfirmacaoPageProps) {
  const params = await searchParams
  const rawEmail = params.email
  const rawSent = params.sent
  const email = typeof rawEmail === 'string' ? rawEmail : undefined
  const sent = typeof rawSent === 'string' ? rawSent !== '0' : true

  return <Confirmacao email={email} sent={sent} />
}
