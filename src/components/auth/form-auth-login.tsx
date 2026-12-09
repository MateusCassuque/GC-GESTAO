"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Form, FormField, FormItem, FormMessage } from "@/components/ui/form"
import { Button } from "@/components/ui/button"
import { Mail, Lock, Loader2, LogIn } from "lucide-react"
import { loginSchema } from "@/lib/validations/auth"
import { InputWithIcon, } from "../lib"

import { useRouter } from "next/navigation"
import { signIn } from "next-auth/react"
import { toast } from "sonner"
import { useState, useTransition } from "react"

type CadastroFormValues = z.infer<typeof loginSchema>
interface ILonginProps {
  onPanding: (panding: boolean) => void
}
export const LoginForm: React.FC<ILonginProps> = ({ onPanding }) => {
  const [loading, setLoading] = useState(false)
  const [panding, TransitionStart] = useTransition()

  const form = useForm<CadastroFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const route = useRouter()

  const onSubmit = (async (user: CadastroFormValues) => {
    try {
      setLoading(true)

      const response = await signIn('credentials', {
        email: user.email,
        password: user.password,
        redirect: false,
      })

      if (response.error) {
        form.setValue('email', '')
        form.setValue('password', '')
        toast.error("Email ou password errado! Verifica e tenta novamente.", { position: 'top-center' })
        return
      }

      onPanding(true)
      TransitionStart(() => {
        route.replace('/perfil')
      })
    } catch (error) {
      form.setValue('email', '')
      form.setValue('password', '')
      toast.error('Error ao Fazer Login')
    } finally {
      setLoading(false)
    }
  })

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-w-md mx-auto">

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              {/* <FormLabel>Email</FormLabel> */}
              <InputWithIcon type="email" icon={Mail} placeholder="Seu e-mail" {...field}  
              not_edit className=""/>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              {/* <FormLabel>Palavra-passe</FormLabel> */}
              <InputWithIcon icon={Lock} placeholder="Palavra Passe" type="password" {...field} password 
              not_edit className="" />
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="h-11 w-full text-sm font-semibold" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin" /> A entrar…
            </>
          ) : (
            <>
              Entrar <LogIn className="size-4" />
            </>
          )}
        </Button>
      </form>
    </Form>
  )
}
