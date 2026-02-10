'use client'

// import { useState } from "react"
import { z } from "zod"
import { motion } from "framer-motion"
import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { zodResolver } from "@hookform/resolvers/zod"
import { useProfileStore } from "@/store/profileStore"
import { stepThreeSchema } from "@/lib/validations/profile"
import { ArrowLeft, MessageCircle, SaveAll, User2, FolderOpenDot, Loader2, Save, X, Edit } from "lucide-react"
import { InputWithIcon, SelectWithIcon, TextAreaWithIcon } from "@/components/lib"
import { Form, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { useUserStore } from "@/store"
import { indentificacaoEBio } from "@/types"
import { useCallback, useEffect, useState } from "react"

interface Props {
  onNext: () => void
  onBack: () => void

  profile?: indentificacaoEBio
  edit?: boolean
}

type stepThreeFomValues = z.infer<typeof stepThreeSchema>


export default function StepThree({ onNext, onBack, profile, edit }: Props) {
  const [editar, setEditar] = useState(false)
  const { updateProfile, loading, saveUpdatedStepThree } = useProfileStore()
  // const { authenticateUser } = useUserStore()


  const form = useForm<stepThreeFomValues>({
    resolver: zodResolver(stepThreeSchema),
    defaultValues: {
      bio: profile?.bio,
      numero: profile?.numero,
      tipo: profile?.tipo
    }
  })

  // const [imagePreview, setImagePreview] = useState<string | null>(null)

  const cancelar = useCallback(() => {
    form.setValue('bio', profile?.bio || '')
    form.setValue('tipo', profile?.tipo || '')
    form.setValue('numero', profile?.numero || '')
    setEditar(true)
  }, [])

  const save = useCallback(async () => {
    const data = form.getValues()
    await saveUpdatedStepThree(data, profile?.profileId || '', profile?.iId || '')
    // authenticateUser()
    setEditar(true)
  }, [])

  const onSubmit = async (dataForm: stepThreeFomValues) => {
    updateProfile({ bio: dataForm.bio, tipo: dataForm.tipo, numero: dataForm.numero, userId: profile?.userId })
    onNext()
  }


  useEffect(() => {
    setEditar(edit || false)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`space-y-4 my-10 mx-2 ${editar ? 'border p-4 rounded-4xl' : 'p-4'}`}
    >
      <h2 className={`text-2xl font-bold mb-4 ${editar ? 'border-b text-primary' : ''}`}>Informações de Perfil</h2>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="tipo"
            render={({ field }) => (
              <FormItem>
                {!edit && <FormDescription>BI | Passaporte | AR | Visto.</FormDescription>}
                {/* <FormLabel className="mt-5">ID</FormLabel> */}
                <SelectWithIcon
                  icon={FolderOpenDot}
                  placeholder="Tipo de Documento"
                  options={[
                    { value: "Passaporte", label: "Passaporte" },
                    { value: "Bilhete Identidade", label: "Bilhete Identidade" },
                    { value: "Visto de Longa Duração", label: "Visto de Longa Duração" },
                    { value: "Autorização de Rezidência", label: "Autorização de Rezidência" },
                  ]}
                  value={field.value}
                  onChange={field.onChange}
                  not_edit={editar}
                />
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="numero"
            render={({ field }) => (
              <FormItem>
                {/* <FormLabel>Palavra-passe</FormLabel> */}
                <InputWithIcon
                  icon={User2}
                  placeholder="Número de Documento"
                  {...field}
                  not_edit={editar}
                  readOnly={editar}
                />
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="my-10">
            <FormField
              control={form.control}
              name="bio"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bio</FormLabel>
                  <TextAreaWithIcon
                    icon={MessageCircle}
                    placeholder="Faça uma breve Biográfia"
                    rows={10}
                    {...field}
                    not_edit={editar}
                    readOnly={editar}
                  />
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className={`flex ${profile?.iId ? 'justify-end space-x-4' : 'justify-between'}`}>
            {profile?.iId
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
              : (
                <>
                  <Button type="button" variant="outline" onClick={onBack} className="flex items-center justify-center" disabled={loading}>
                    <ArrowLeft />
                    Voltar
                  </Button>

                  <Button type="submit" className="flex items-center justify-center" disabled={loading}>
                    {loading ? 'Finalizando...' : 'Finalizar'}
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <SaveAll />}

                  </Button>
                </>
              )}
          </div>
        </form>
      </Form>
    </motion.div>
  )
}
