'use client'

import Link from "next/link"
import { LogIn, UserPlus } from "lucide-react"
import Image from "next/image"
import CadastroForm from "./form-auth-register"
import { SocialAuth } from "@/app/(auth)/socialAuth"
import { signIn } from "next-auth/react"
import { toast } from "sonner"
import { useEffect, useState } from "react"
import { LoginForm } from "./form-auth-login"
import { useStore } from "@/store"

interface IAuthProps {
  login?: boolean
}

export const GoogleLogin = async () => {
  try {
    // const formMail = form.getValues()
    signIn('google')
    // toast({
    //   title: "Success!",
    //   description: "Check your Email for the magic Link to Login."
    // })
  } catch (error) {
    // form.setValue('email', '')
    // form.setValue('password', '')
    toast.error('Erro ao logar com google')
  }
}

export const AuthForm = ({ login }: IAuthProps) => {
  const [pandingLogin, setPandingLogin] = useState(false)

  const handlePanding = (panding: boolean) => {
    setPandingLogin(panding)
  }

  const { tenant, setTenant } = useStore()

  useEffect(() => {
    setTenant()
  }, [setTenant])


  return (
    <div className="flex min-h-[80dvh] items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-4">
        <div className="flex items-center justify-center w-full m-0 p-0">
          <Image
            alt={"Logotipo do Freela AO"}
            src={tenant === 'store' || tenant === 'local' ? '/images/tudoAqui.png' : '/placeholder.png'}
            width={pandingLogin ? 200 : 250}
            height={pandingLogin ? 200 : 250}
            className={`${pandingLogin ? "animate-pulse" : undefined}`}
          />
        </div>

        <>

          {pandingLogin ?
            undefined
            :
            <>
              {login ? (
                <h1 className="text-center text-3xl font-bold tracking-tight text-foreground">
                  <LogIn className="mr-2 inline-block h-6 w-6 text-primary" />
                  Entrar na Conta
                </h1>
              ) : (
                <h1 className="text-center text-3xl font-bold tracking-tight text-foreground">
                  <UserPlus className="mr-2 inline-block h-6 w-6 text-primary" />
                  Crear Conta
                </h1>
              )}

              {login ? (
                <p className="mt-2 text-center text-sm text-muted-foreground">
                  Ou{" "}
                  <Link href={"/cadastrar"} className="font-medium text-primary" prefetch={false}>
                    <UserPlus className="mr-2 inline-block h-4 w-4" />
                    Cria uma nova Conta
                  </Link>
                </p>
              ) : (
                <p className="mt-2 text-center text-sm text-muted-foreground">
                  Ou{" "}
                  <Link href={"/entrar"} className="font-medium text-primary" prefetch={false}>
                    <LogIn className="mr-2 inline-block h-4 w-4" />
                    Loga na minha Conta
                  </Link>
                </p>
              )}

              {login ? (
                <LoginForm onPanding={handlePanding} />

              ) : (
                <CadastroForm />
              )}

              {/* <SocialAuth action={GoogleLogin} /> */}
            </>
          }
        </>

      </div>
    </div>
  )
}
