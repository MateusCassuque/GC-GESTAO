import ConfirmarEmail from "@/components/auth/confirmar-email"

export const metadata = {
  title: 'Confirmar email',
  description: 'Confirme o endereço de email da sua conta KShop.',
}

interface ConfirmarEmailPageProps {
  searchParams: Promise<{
    email?: string | string[]
    token?: string | string[]
  }>
}

export default async function ConfirmarEmailPage({
  searchParams,
}: ConfirmarEmailPageProps) {
  const params = await searchParams
  const rawEmail = params.email
  const rawToken = params.token

  return (
    <ConfirmarEmail
      email={typeof rawEmail === 'string' ? rawEmail : undefined}
      token={typeof rawToken === 'string' ? rawToken : undefined}
    />
  )
}
