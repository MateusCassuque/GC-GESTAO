"use client"

import { useForm, FormProvider } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { motion } from "framer-motion"
import { toast } from "sonner"
import { useState, useCallback } from "react"
import { useProjectStore } from "@/store/projetoStore"
import { Category, Skill, skillsByCategory, UserSkill, CreateProjectInput, Project } from "@/types"
import { useRouter } from "next/navigation"
import { createProjectSchema, CreateProjectSchema } from "@/lib/validations"
import { Loader2, SaveAll, ArrowRight, ArrowLeft } from "lucide-react"
import SkillsSelector from "@/components/lib/skillsRegister"
import { Combobox } from "@/components/ui/combobox"
import { Label } from "@radix-ui/react-label"
// import { image } from "@/firebase/uploadImage"

interface IProjetoFormProps {
  profileId?: string
  categorias: skillsByCategory[]
  projeto?: Project
}

export default function ProjectFormSteps({ profileId, categorias, projeto }: IProjetoFormProps) {
  const [selectedSkills, setSelectedSkills] = useState<UserSkill[]>([])
  const [previewURL, setPreviewURL] = useState<string | null>()
  const [categoriaId, setCategoriaId] = useState('')
  const { addProject, loading, setLoading } = useProjectStore()
  const [file, setFile] = useState<File | null>()
  const router = useRouter()

  const [step, setStep] = useState(1)

  const form = useForm<CreateProjectSchema>({
    resolver: zodResolver(createProjectSchema),
    defaultValues: {
      titulo: projeto?.titulo || "",
      descricao: projeto?.descricao || "",
      link: projeto?.link || "",
      skills: [],
      tipoServico: "Remoto",
      nivelDificuldade: "Básico",
      status: "OPEN",
      orcamento: undefined,
      prazoEntrega: "",
      localizacao: "",
      profileId,
      categoriaId: '',
    },
  })

  const handleFileChenge = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)

      const url = URL.createObjectURL(selectedFile)
      setPreviewURL(url)
    }
  }

  const nextStep = () => {
    setStep((prev) => Math.min(prev + 1, steps.length))

    if (step == 4) {
      const data = form.getValues()
      form.setValue('imagem', 'Não Aplicavél')
      data.orcamento ? data.orcamento : form.setValue('orcamento', 1)
      data.prazoEntrega ? data.prazoEntrega : form.setValue('prazoEntrega', 'Não Aplicavél')
      data.localizacao ? data.localizacao : form.setValue('localizacao', 'Não Aplicavél')
      data.link ? data.link : form.setValue('link', 'Não Aplicavél')
    }
  }

  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1))

  const onSubmit = async (data: CreateProjectSchema) => {
    try {
      setLoading(true)

      const dadosProjecto: CreateProjectInput = {
        link: data.link,
        titulo: data.titulo,
        skills: data.skills,
        imagem: data.imagem,
        profileId: profileId || '',
        categoriaId: categoriaId,
        status: data.status || '',
        orcamento: data.orcamento,
        descricao: data.descricao,
        tipoServico: data.tipoServico,
        localizacao: data.localizacao,
        prazoEntrega: data.prazoEntrega,
        nivelDificuldade: data.nivelDificuldade,
      }

      // if (file) {
      //   const imgLink = await image.imgUpload(file)
      //   dadosProjecto.imagem = imgLink

      //   const newProjct = await addProject(dadosProjecto)

      //   if (imgLink && !newProjct) {
      //     image.deleteFile(imgLink)
      //     return
      //   }
      //   router.push("/settings/projetos")
      //   return
      // }

      const newPro = await addProject(dadosProjecto)
      if (newPro) {
        router.push("/settings/projetos")
      }

      return
    } catch (error) {
      console.error(error)
      toast.error("Erro ao cadastrar projeto")
    } finally {
      setLoading(false)
    }
  }

  const skills = useCallback((skillsSelected: Skill[]) => {
    const userSkills = skillsSelected.map(skill => {
      return {
        id: skill.id,
        profileId: profileId || '',
        skill: {
          ...skill,
          category: {
            id: '',
            name: ''
          }
        }
      }
    })
    setSelectedSkills(userSkills)
    form.setValue("skills", skillsSelected.map((s) => s.name))
    nextStep()
  }, [form, setSelectedSkills])

  const steps = [
    { label: "Informações" },
    { label: "Skills" },
    { label: "Serviço" },
    { label: "Imagem" },
    { label: "Confirmar" },
  ]

  const stepsContent = [
    // Step 01
    <>
      <Combobox
        key={1}
        options={categorias.map(c => ({ label: c.name, value: c.id }))}
        value={categoriaId || ""}
        onValueChange={(categoryId) =>
          setCategoriaId(categorias.find(c => c.id === categoryId)?.id || '')
        }
        overflow
        placeholder="Categória do Serviço"
      />
      <Input placeholder="Título do projeto" {...form.register("titulo")} className="max-w-xl" />
      <Textarea placeholder="Descrição detalhada" {...form.register("descricao")} className="max-w-xl" />
    </>,

    // Step 02
    <>
      <SkillsSelector categories={categorias} onConfirm={skills} skillsOnly userSkills={selectedSkills} prevStep={prevStep} />
    </>,

    // Step 03
    <>
      <Select
        value={form.watch("tipoServico")}
        onValueChange={(value: "Remoto" | "Presencial" | "Híbrido") =>
          form.setValue("tipoServico", value)
        }
      >
        <SelectTrigger>
          <SelectValue placeholder="Tipo de serviço" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Remoto">Remoto</SelectItem>
          <SelectItem value="Presencial">Presencial</SelectItem>
          <SelectItem value="Híbrido">Híbrido</SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={form.watch("nivelDificuldade")}
        onValueChange={(value: "Básico" | "Intermediário" | "Avançado") =>
          form.setValue("nivelDificuldade", value)
        }
      >
        <SelectTrigger>
          <SelectValue placeholder="Nível de dificuldade" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Básico">Básico</SelectItem>
          <SelectItem value="Intermediário">Intermediário</SelectItem>
          <SelectItem value="Avançado">Avançado</SelectItem>
        </SelectContent>
      </Select>

      <Input
        type="number"
        placeholder="Orçamento em Kz"
        {...form.register("orcamento", { valueAsNumber: true })}
        className="max-w-xl"
      />
      <Input type="date" {...form.register("prazoEntrega")}
        className="max-w-xl" />
      <Input placeholder="Localização (opcional)" {...form.register("localizacao")}
        className="max-w-xl" />
    </>,

    // Step 04
    <>
      {previewURL && file && (
        <>
          {file.type.startsWith('image/') ? (
            <img src={previewURL} alt="Imagem Do Projecto" className="w-64 rounded shadow" />
          ) : file.type === 'application/pdf' ? (
            <iframe src={previewURL} className="w-full h-[500px]:" />
          ) : <p>Tipo de arquivo não suportado para preview.</p>}
        </>
      )}


      <Label>Imagem do Projecto</Label>
      <Input type="file" accept="image/*,application/pdf" {...form.register("imagem")} onChange={handleFileChenge} className="max-w-xl" />
      <Input placeholder="Link externo (opcional)" {...form.register("link")} className="max-w-xl" />
    </>,

    // Step 05
    <>
      <p className="text-muted-foreground text-sm">Revise todas as informações antes de salvar.</p>
    </>,
  ]

  return (
    <FormProvider {...form}>
      <motion.form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-md sm:text-2xl font-bold bg-card text-center mb-20 p-5">
          N O V O &nbsp; &nbsp; P R O J E C T O 📦
        </h2>

        {/* Step Indicator */}
        <div className="flex items-center justify-between mb-6 mx-10">
          {steps.map((s, i) => (
            <div key={i} className="flex flex-col items-center flex-1 relative">
              <motion.div
                className={`rounded-full w-8 h-8 flex items-center justify-center border-2 text-sm font-bold 
                ${step === i + 1 ? 'bg-primary text-white border-primary' : step > i + 1 ? 'bg-green-500 text-white border-green-500' : 'bg-muted border-border text-muted-foreground'}`}
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {i + 1}
              </motion.div>
              <span className="text-xs mt-1 text-center text-muted-foreground">{s.label}</span>

              {i < steps.length - 1 && (
                <div className="absolute top-4 left-full w-full h-0.5 bg-muted z-0">
                  <motion.div
                    className={`h-0.5 bg-primary`}
                    initial={{ width: 0 }}
                    animate={{ width: step > i + 1 ? '100%' : '0%' }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-semibold text-primary text-center mt-10">{steps[step - 1].label}</h2>

        <div className="space-y-3 flex flex-col justify-center items-center h-72 mx-5">{stepsContent[step - 1]}</div>

        <div className="flex justify-between items-center pt-4 mx-4">
          {step > 1 && (
            <>
              {step != 2 ?
                <Button type="button" onClick={prevStep} variant="outline">
                  <ArrowLeft className="mr-1 h-4 w-4" /> Voltar
                </Button>
                : undefined}
            </>
          )}

          {step < steps.length ? (
            <>
              {step != 2 ?
                <div className="flex justify-end w-full">
                  <Button type="button" onClick={nextStep} className="">
                    Próximo <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
                : undefined}
            </>
          ) : (
            <Button type="submit" disabled={loading}>
              Salvar
              {loading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <>
                  <SaveAll className="mr-2" />
                </>
              )}
            </Button>
          )}
        </div>
      </motion.form>
    </FormProvider>
  )
}
