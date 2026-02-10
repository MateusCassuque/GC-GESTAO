'use client'

import { Form, FormDescription, FormField, FormItem, FormMessage } from "@/components/ui/form"
import { User, Phone, Globe, UserPlus, ArrowRight, Edit, X, Save, Loader2 } from "lucide-react"
import { stepOneSchema } from "@/lib/validations/profile"
import { ProfileData, useProfileStore } from "@/store/profileStore"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { useForm } from "react-hook-form"
import { motion } from "framer-motion"
import { z } from "zod"
import { useCallback, useEffect, useState } from "react"
import { pessoais } from "@/types"
import { useUserStore } from "@/store"
import { InputWithIcon, SelectWithIcon } from "@/components/lib"

interface Props {
  onNext: () => void
  profile?: pessoais
  edit?: boolean
}

type stepOneFormValues = z.infer<typeof stepOneSchema>

export default function StepOne({ onNext, profile, edit }: Props) {
  const { updateProfile, saveUpdatedStepOne, loading } = useProfileStore()
  // const { authenticateUser } = useUserStore()
  const [editar, setEditar] = useState(false)

  const form = useForm<stepOneFormValues>({
    resolver: zodResolver(stepOneSchema),
    defaultValues: {
      nome: profile?.nome,
      apelido: profile?.apelido,
      telefone: profile?.telefone,
      genero: profile?.genero,
      nacionalidade: profile?.nacionalidade,
    }
  })

  const onSubmit = (data: stepOneFormValues) => {
    updateProfile(data)
    onNext()
  }

  useEffect(() => {
    setEditar(edit || false)
  }, [])


  const cancelar = useCallback(() => {
    form.setValue('nome', profile?.nome || '')
    form.setValue('genero', profile?.genero || '')
    form.setValue('apelido', profile?.apelido || '')
    form.setValue('telefone', profile?.telefone || '')
    form.setValue('nacionalidade', profile?.nacionalidade || '')
    setEditar(true)
  }, [])

  const save = useCallback(async () => {
    const data = form.getValues()
    await saveUpdatedStepOne(data, profile?.profileId || '')
    // authenticateUser()
    setEditar(true)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`space-y-4 mt-20 mx-2 ${editar ? 'border p-4 rounded-4xl' : 'p-4'}`}
    >
      <h2 className={`text-2xl font-bold mb-4 ${editar ? 'border-b text-primary' : ''}`}>Informações Pessoais</h2>
      <Form {...form}>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

          <FormField
            control={form.control}
            name="nome"
            render={({ field }) => (
              <FormItem>
                {!editar && (<FormDescription>Informções Pessoas detalhadas podem ajudar na melhor utilização do App.</FormDescription>)}
                {/* <FormLabel>Nome completo</FormLabel> */}
                <InputWithIcon
                  icon={User}
                  placeholder="Nomes Proprio"
                  {...field}
                  readOnly={editar}
                  not_edit={editar}
                />
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="apelido"
            render={({ field }) => (
              <FormItem>
                {/* <FormLabel>Nome completo</FormLabel> */}
                <InputWithIcon
                  icon={User}
                  placeholder="Apelido"
                  {...field}
                  readOnly={editar}
                  not_edit={editar}
                />
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="telefone"
            render={({ field }) => (
              <FormItem>
                {/* <FormLabel>Email</FormLabel> */}
                <InputWithIcon
                  icon={Phone}
                  placeholder="Telefone"
                  {...field}
                  readOnly={editar}
                  not_edit={editar}
                />
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="nacionalidade"
            render={({ field }) => (
              <FormItem>
                {/* <FormLabel>Palavra-passe</FormLabel> */}
                <InputWithIcon
                  icon={Globe}
                  placeholder="País"
                  {...field}
                  readOnly={editar}
                  not_edit={editar}
                />
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="genero"
            render={({ field }) => (
              <FormItem>
                {/* <FormLabel className="mt-5">Genero</FormLabel> */}
                <SelectWithIcon
                  icon={UserPlus}
                  placeholder="Selecione o seu Genéro"
                  options={[
                    { value: "Masculino", label: "Masculino" },
                    { value: "Femenino", label: "Femenino" },
                  ]}
                  value={field.value}
                  onChange={field.onChange}
                  // disabled={editar}
                  not_edit={editar || false}
                />
                {!editar && (<FormDescription>Escolha o genéro que ti identifica.</FormDescription>)}
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex justify-end space-x-4">
            {profile?.profileId
              ? (
                <>
                  {editar ? (
                    <Button className="flex items-center justify-center" onClick={(e) => {
                      e.preventDefault()
                      setEditar(!editar)
                    }}>
                      Editar
                      <Edit />
                    </Button>
                  ) : (
                    <>
                      <Button className="flex items-center justify-center" variant={'destructive'} onClick={(e) => {
                        e.preventDefault()
                        cancelar()
                      }}>
                        Cancelar
                        <X />
                      </Button>

                      <Button className="flex items-center justify-center p-4" variant={'secondary'} onClick={(e) => {
                        e.preventDefault()
                        save()
                      }}>
                        {loading ? 'Salvando...' : 'Salvar'}
                        {loading ? <Loader2 className="animate-spin" /> : <Save />}
                      </Button>
                    </>
                  )}
                </>
              )
              : <Button type="submit" className="flex items-center justify-center">
                Próximo
                <ArrowRight />
              </Button>}
          </div>
        </form>
      </Form>
    </motion.div>
  )
}
