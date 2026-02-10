"use client"

import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { RedeSocial } from "@/types"
import { motion } from "framer-motion"
import { useRedeSocialStore } from "@/store"
import { InputWithIcon, SelectWithIcon } from "@/components/lib"
import { Globe, Link, Loader2, SaveAll, X } from "lucide-react"
import { Form, FormField, FormItem, FormMessage } from "@/components/ui/form"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { SocialMediaSchema } from "@/lib/validations"
import { zodResolver } from "@hookform/resolvers/zod"

interface RedeSocialModalProps {
  open: boolean
  onClose: () => void
  profileId: string
  initialData?: RedeSocial | null
}

type SocialMediaType = z.infer<typeof SocialMediaSchema>

export function RedeSocialModal({ open, onClose, profileId, initialData }: RedeSocialModalProps) {
  const isEdit = !!initialData
  const { addRede, updateRede, loading } = useRedeSocialStore()

  const form = useForm<SocialMediaType>({
    resolver: zodResolver(SocialMediaSchema),
  })

  useEffect(() => {
    form.setValue('tipo', initialData?.tipo || '')
    form.setValue('url', initialData?.url || '')
  }, [initialData])

  const handleSave = async (data: SocialMediaType) => {
    if (isEdit && initialData.id) {
      await updateRede(initialData.id, { tipo: data.tipo, url: data.url })
    } else {
      await addRede({ tipo: data.tipo, url: data.url, profileId })
    }
    
    onClose()
    form.reset({
      tipo: '',
      url: ''
    })
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <Form {...form}>

        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>{isEdit ? "Editar Rede Social" : "Adicionar Rede Social"}</DialogTitle>
          </DialogHeader>

          <form onSubmit={form.handleSubmit(handleSave)} >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >

              <FormField
                control={form.control}
                name="tipo"
                render={({ field }) => (
                  <FormItem>
                    <SelectWithIcon
                      icon={Link}
                      placeholder="Tipo (ex: Instagram, Linkedin)"
                      options={[
                        { value: "X", label: "X" },
                        { value: "Facebook", label: "Facebook" },
                        { value: "Instagram", label: "Instagram" },
                        { value: "LinkedIn", label: "LinkedIn" },
                        { value: "WebSite", label: "Web Site" },
                      ]}
                      value={field.value}
                      onChange={field.onChange}
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="url"
                render={({ field }) => (
                  <FormItem>
                    <InputWithIcon
                      icon={Globe}
                      placeholder="URL"
                      {...field}
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter className="mt-4">
                <Button disabled={loading} variant="ghost" className="flex items-center justify-center space-x-2" onClick={(e) => {
                  e.preventDefault()
                  onClose()
                }}>
                  <span className="">
                    Cancelar
                  </span>
                  <X />
                </Button>
                <Button disabled={loading} type="submit" className="flex items-center justify-center space-x-2">
                  {isEdit ? "Salvar Alterações" : "Adicionar"}
                  {loading ? <Loader2 className="animate-spin" /> : <SaveAll />}
                </Button>
              </DialogFooter>
            </motion.div>
          </form>
        </DialogContent>
      </Form>
    </Dialog>
  )
}
