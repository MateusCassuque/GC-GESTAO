'use client'

import { Home, Building2, ArrowRight, ArrowLeft, Building, Map, Globe, Edit, X, Save, Loader2 } from "lucide-react"
import { Form, FormDescription, FormField, FormItem, FormMessage } from "@/components/ui/form"
import { stepTwoSchema } from "@/lib/validations/profile"
import { useProfileStore } from "@/store/profileStore"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { useForm } from "react-hook-form"
import { InputWithIcon } from "@/components/lib"
import { motion } from "framer-motion"

import { z } from "zod"
import { endereco } from "@/types"
import { useCallback, useEffect, useState } from "react"

interface Props {
  onNext: () => void
  onBack: () => void
  profile?: endereco
  edit?: boolean
}
type stepTwoFormValues = z.infer<typeof stepTwoSchema>

export default function StepTwo({ onNext, onBack, profile, edit }: Props) {
  const [editar, setEditar] = useState(false)
  const { updateProfile, saveUpdatedStepTwo, loading } = useProfileStore()

  const form = useForm<stepTwoFormValues>({
    resolver: zodResolver(stepTwoSchema),
    defaultValues: {
      rua: profile?.rua,
      bairro: profile?.bairro,
      comuna: profile?.comuna,
      municipio: profile?.municipio,
      provincia: profile?.provincia,
      pais: profile?.pais,
    }
  })


  const onSubmit = (data: stepTwoFormValues) => {
    updateProfile(data)
    onNext()
  }

  useEffect(() => {
    setEditar(edit || false)
  }, [])

  const cancelar = useCallback(() => {
    form.setValue('rua', profile?.rua || '')
    form.setValue('bairro', profile?.bairro || '')
    form.setValue('comuna', profile?.comuna || '')
    form.setValue('municipio', profile?.municipio || '')
    form.setValue('provincia', profile?.provincia || '')
    form.setValue('pais', profile?.pais || '')
    setEditar(true)
  }, [])

  const save = useCallback(async () => {
    const data = form.getValues()
    await saveUpdatedStepTwo(data, profile?.id || 0)
    // authenticateUser()
    setEditar(true)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`space-y-4 mt-10 mx-2 ${editar ? 'border p-4 rounded-4xl' : 'p-4'}`}
    >
      <h2 className={`text-2xl font-bold mb-4 ${editar ? 'border-b text-primary' : ''}`}>Endereço</h2>
      <Form {...form}>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

          <FormField
            control={form.control}
            name="rua"
            render={({ field }) => (
              <FormItem>
                {!editar && <FormDescription>Informe o teu endereço correctamente.</FormDescription>}
                {/* <FormLabel>Nome completo</FormLabel> */}
                <InputWithIcon
                  icon={Home}
                  placeholder="Rua"
                  {...field}
                  not_edit={editar}
                  readOnly={editar}
                />
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="bairro"
            render={({ field }) => (
              <FormItem>
                {/* <FormLabel>Nome completo</FormLabel> */}
                <InputWithIcon
                  icon={Building}
                  placeholder="Bairro"
                  {...field}
                  not_edit={editar}
                  readOnly={editar}
                />
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="comuna"
            render={({ field }) => (
              <FormItem>
                {/* <FormLabel>Nome completo</FormLabel> */}
                <InputWithIcon
                  icon={Building}
                  placeholder="Destrito"
                  {...field}
                  not_edit={editar}
                  readOnly={editar}
                />
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="municipio"
            render={({ field }) => (
              <FormItem>
                {/* <FormLabel>Email</FormLabel> */}
                <InputWithIcon
                  icon={Building2}
                  placeholder="Município"
                  {...field}
                  not_edit={editar}
                  readOnly={editar}

                />
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="provincia"
            render={({ field }) => (
              <FormItem>
                {/* <FormLabel>Palavra-passe</FormLabel> */}
                <InputWithIcon
                  icon={Map}
                  placeholder="Província"
                  {...field}
                  not_edit={editar}
                  readOnly={editar}
                />
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="pais"
            render={({ field }) => (
              <FormItem>
                {/* <FormLabel>Palavra-passe</FormLabel> */}
                <InputWithIcon
                  icon={Globe}
                  placeholder="País"
                  {...field}
                  not_edit={editar}
                  readOnly={editar}
                />
                <FormMessage />
              </FormItem>
            )}
          />

          <div className={`flex ${profile?.id ? 'justify-end space-x-4' : 'justify-between'}`}>
            {profile?.id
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
                        <Save />
                      </Button>
                    </>
                  )}
                </>
              )
              : (
                <>
                  <Button type="button" variant="outline" onClick={onBack} className="flex items-center justify-center">
                    <ArrowLeft />
                    Voltar
                  </Button>

                  <Button type="submit" className="flex items-center justify-center">
                    Próximo
                    <ArrowRight />
                  </Button>
                </>
              )}
          </div>
        </form>
      </Form>
    </motion.div>
  )
}
