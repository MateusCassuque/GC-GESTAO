"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Form, FormField, FormItem, FormLabel, FormDescription, FormMessage } from "@/components/ui/form"
import { Button } from "@/components/ui/button"
import { User, Mail, Lock, UserPlus, Loader2 } from "lucide-react"
import { registerSchema } from "@/lib/validations/auth"
import { InputWithIcon, SelectWithIcon } from "../lib"

import { useRouter } from "next/navigation"
import { useUserStore } from "@/store"
import { Checkbox } from "../ui/checkbox"
import Link from "next/link"

type CadastroFormValues = z.infer<typeof registerSchema>

export default function CadastroForm() {
  const form = useForm<CadastroFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      role: undefined,
    },
  })

  const route = useRouter()
  const { createUser, loading } = useUserStore()

  const onSubmit = (async (user: CadastroFormValues) => {
    const id = await createUser({
      email: user.email,
      password: user.password,
      name: user.name,
      role: user.role
    })

    if (id) {
      route.push('confirmacao')
    }
  })

  return (
    <Form {...form}>
      <div className="space-y-4 text-center mb-10">
        <p className="text-muted-foreground md:text-lg">Registra facilmente um novo Freelancer / Cliente.</p>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-w-md mx-auto">

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              {/* <FormLabel>Nome completo</FormLabel> */}
              <InputWithIcon icon={User} placeholder="Nome completo" {...field}
                not_edit className="" />
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              {/* <FormLabel>Email</FormLabel> */}
              <InputWithIcon type="email" icon={Mail} placeholder="Seu e-mail" {...field}
                not_edit className="" />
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
              <InputWithIcon icon={Lock} placeholder="Palavra Passe" type="password" {...field}
                not_edit className="" password />
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="role"
          render={({ field }) => (
            <FormItem>
              {/* <FormLabel className="mt-5">Objectivo Principal</FormLabel> */}
              <SelectWithIcon
                icon={UserPlus}
                placeholder="Selecione o seu perfil"
                not_edit
                options={[
                  { value: "STORE_OWNER", label: "VENDEDOR" },
                  // { value: "STORE_STAFF", label: "STORE_STAFF" },
                  // { value: "DELIVERY", label: "DELIVERY" },
                  { value: "CUSTOMER", label: "CLIENTE" },
                ]}
                value={field.value}
                onChange={field.onChange}
              />
              <FormDescription>Escolha o tipo de conta que pretende.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />


        <FormField
          control={form.control}
          name="terms"
          render={({ field }) => (
            <FormItem>
              <div className="flex items-center gap-2">
                <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                <label>
                  Eu concordo com os <Button variant={'link'} asChild><Link href="/termos">Termos</Link></Button> e{" "}
                  <Button variant={'link'} asChild><Link href="/privacidade">Privacidade</Link></Button>
                </label>
              </div>
              {/* <FormDescription>Escolha o tipo de conta que pretende.</FormDescription> */}
              <FormMessage />
            </FormItem>
          )}
        />




        {/* <FormField
          control={form.control}
          name="mensagem"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Mensagem opcional</FormLabel>
              <TextAreaWithIcon
                icon={MessageCircle}
                placeholder="Mensagem opcional"
                rows={3}
                {...field}
              />
              <FormMessage />
            </FormItem>
          )}
        /> */}

        <Button type="submit" className="w-full" disabled={loading} >Começar Grátis {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : '🚀'} </Button>
      </form>
    </Form>
  )
}
