import { AuthForm } from "@/components/auth/auth-form"


export const metadata = {
  title: 'Entrar',
  description: 'Entre na sua conta KShop e continue a gerir a sua loja online.',
}

export default function SignUpPage() {

  return (
    <AuthForm login />
  )
}
