"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { BadgeDollarSignIcon, BookOpenTextIcon, Clock, Loader2, LocateFixedIcon, LucideGavel, MapPin, SaveAll, StarHalf, Text } from "lucide-react"
import SkillsSelector from "@/components/lib/skillsRegister"
import { useProjectStore } from "@/store/projetoStore"
import { Project, ProjectShow } from "@/types"
import { updateProjectSchema, UpdateProjectSchema } from "@/lib/validations"
import { InputWithIcon, SelectWithIcon, TextAreaWithIcon } from "@/components/lib"

interface iProjectShow {
  projeto: Project
}

export default function ProjectEditShow({ projeto }: iProjectShow) {
  const router = useRouter()
  const { updateProject, loading } = useProjectStore()

  useEffect(() => {
    form.reset({
      titulo: projeto.titulo,
      descricao: projeto.descricao,
      status: projeto.status as 'SELECTED' | 'OPEN' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED',
      tipoServico: projeto.tipoServico as "Remoto" | "Presencial" | "Híbrido",
      nivelDificuldade: projeto.nivelDificuldade as "Básico" | "Intermediário" | "Avançado",
      orcamento: projeto.orcamento || 0,
      prazoEntrega: projeto.prazoEntrega?.toDateString() || "",
      localizacao: projeto.localizacao || "",
      skills: projeto.skills || []
    })
  }, [])

  // const handleUpdate = async () => {
  //   router.refresh()
  // }

  const route = useRouter()

  const form = useForm<UpdateProjectSchema>({
    resolver: zodResolver(updateProjectSchema),
    defaultValues: {
      titulo: projeto.titulo,
      descricao: projeto.descricao,
      status: projeto.status as 'SELECTED' | 'OPEN' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED' | undefined,
      tipoServico: projeto.tipoServico as "Remoto" | "Presencial" | "Híbrido" | undefined,
      nivelDificuldade: projeto.nivelDificuldade as "Básico" | "Intermediário" | "Avançado" | undefined,
      orcamento: projeto.orcamento || undefined,
      prazoEntrega: projeto.prazoEntrega?.toString(),
      localizacao: projeto.localizacao || '',
      skills: []
    }
  })


  const onSubmit = async (values: UpdateProjectSchema) => {
    const praso = new Date(values.prazoEntrega || '')

    const id = await updateProject({
      id: projeto.id,
      categoriaId: projeto.categoriaId,
      profileId: projeto.profileId,
      titulo: values.titulo,
      descricao: values.descricao,
      nivelDificuldade: values.nivelDificuldade,
      skills: values.skills,
      status: values.status,
      tipoServico: values.tipoServico,
      localizacao: values.localizacao,
      orcamento: values.orcamento,
      prazoEntrega: praso,
      createdAt: projeto.createdAt,
      imagem: projeto.imagem,
      link: projeto.link,
      updatedAt: projeto.updatedAt,
    })

    if (id) {
      route.push(`/projeto/${projeto.id}`)
      route.refresh()
    }
    return
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto space-y-6 mb-20"
    >
      <h2 className="text-md sm:text-2xl font-bold bg-card p-5 text-center mb-10 shadow-xl">
        {(' Detalhes do Projeto').toUpperCase()}
      </h2>

      <div className="flex justify-center">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 mx-5 max-w-2xl">
          <InputWithIcon icon={Text} placeholder="Título" {...form.register("titulo")} />
          <TextAreaWithIcon icon={BookOpenTextIcon} placeholder="Descrição" {...form.register("descricao")} />

          {/* <SkillsSelector
          categories={[]} // ou passa tuas categorias se quiser filtrar
          onConfirm={(skills) => form.setValue("skills", skills)}
          userSkills={form.watch("skills")}
        /> */}

          {/* <Select value={form.watch("status")}
          onValueChange={(value) => form.setValue("status", value as 'SELECTED' | 'OPEN' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED')}
        >
          <SelectTrigger><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="Aberto">Aberto</SelectItem>
            <SelectItem value="Em andamento">Em andamento</SelectItem>
            <SelectItem value="Concluído">Concluído</SelectItem>
            <SelectItem value="Cancelado">Cancelado</SelectItem>
          </SelectContent>
        </Select> */}

          {/* <Select value={form.watch("tipoServico")}
          onValueChange={(value) => form.setValue("tipoServico", value as "Remoto" | "Presencial" | "Híbrido")}
        >
          <SelectTrigger><SelectValue placeholder="Tipo de serviço" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="Remoto">Remoto</SelectItem>
            <SelectItem value="Presencial">Presencial</SelectItem>
            <SelectItem value="Híbrido">Híbrido</SelectItem>
          </SelectContent>
        </Select> */}

          {/* <Select value={form.watch("nivelDificuldade")}
          onValueChange={(value) => form.setValue("nivelDificuldade", value as "Básico" | "Intermediário" | "Avançado")}
        >
          <SelectTrigger><SelectValue placeholder="Nível" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="Básico">Básico</SelectItem>
            <SelectItem value="Intermediário">Intermediário</SelectItem>
            <SelectItem value="Avançado">Avançado</SelectItem>
          </SelectContent>
        </Select> */}
          <SelectWithIcon
            icon={StarHalf}
            onChange={(value) => form.setValue("status", value as 'SELECTED' | 'OPEN' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED')}
            placeholder="Nível"
            value={form.watch("status")}
            // 
            options={
              [
                { value: 'Aberto', label: 'Aberto' },
                { value: 'Em andamento', label: 'Em andamento' },
                { value: 'Concluído', label: 'Concluído' },
                { value: 'Cancelado', label: 'Cancelado' },
              ]
            } />

          <SelectWithIcon
            icon={LocateFixedIcon}
            onChange={(value) => form.setValue("tipoServico", value as "Remoto" | "Presencial" | "Híbrido")}
            placeholder="Nível"
            value={form.watch("tipoServico")}
            // 
            options={
              [
                { value: 'Remoto', label: 'Remoto' },
                { value: 'Presencial', label: 'Presencial' },
                { value: 'Híbrido', label: 'Híbrido' },
              ]
            } />

          <SelectWithIcon
            icon={LucideGavel}
            onChange={(value) => form.setValue("nivelDificuldade", value as "Básico" | "Intermediário" | "Avançado")}
            placeholder="Nível"
            value={form.watch("nivelDificuldade")}
            // 
            options={
              [
                { value: 'Básico', label: 'Básico' },
                { value: 'Intermediário', label: 'Intermediário' },
                { value: 'Avançado', label: 'Avançado' },
              ]
            } />

          <InputWithIcon icon={BadgeDollarSignIcon} type="number" placeholder="Orçamento (Kz)" {...form.register("orcamento", { valueAsNumber: true })} />
          <InputWithIcon icon={Clock} type="date" {...form.register("prazoEntrega")} />
          <InputWithIcon icon={MapPin} placeholder="Localização" {...form.register("localizacao")} />

          <Button type="submit" disabled={loading} className="w-full flex items-center gap-2">
            {loading ? "Salvando..." : "Salvar Alterações"}
            {loading ? <Loader2 className="animate-spin" /> : <SaveAll />}
          </Button>
        </form>
      </div>
    </motion.div>
  )
}

