"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Loader2, ClipboardPlus, Search } from "lucide-react"
import { useProjectStore } from "@/store/projetoStore"
import Link from "next/link"
import { ProjectCard } from "@/components/perfis"
import { useEffect, useState } from "react"
import { useUserStore } from "@/store"
import { useMediaQuery } from "usehooks-ts"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LogoLoading } from "@/components/layout"


const listVariants = {
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}


export default function ProjectList() {
  const { UserProjects, deleteProject, loading, externalLoading, getProjects } = useProjectStore()
  const moble = useMediaQuery('(max-width: 425px)')
  const [status, setStatus] = useState("OPEN")
  const { currentUser } = useUserStore()
  const [count, setCount] = useState(0)
  const [search, setSearch] = useState("")


  const handleDelete = async (id: string) => {
    await deleteProject(id)
  }

  useEffect(() => {
    getProjects(currentUser?.pessoa?.id || '')
  }, [getProjects, currentUser])

  const projetosFiltrados = UserProjects.filter(
    (proj) =>
      proj.status === status &&
      (proj.titulo.toLowerCase().includes(search.toLowerCase())

      ))

  return (
    <>
      {externalLoading ? (
        <LogoLoading />
      ) : (
        <>
          <h1 className="text-md sm:text-2xl font-bold px-5 mt-15 mb-5 mx-4"> Projectos </h1>
          {/* Barra de pesquisa */}
          <div className="relative max-w-md mx-7">
            <Search className="absolute left-2 top-2.5 text-muted-foreground" size={18} />
            <Input
              placeholder="Pesquisar Jobs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8"
            />
          </div>

          <Button variant={'default'} className='my-8 mx-4 p-5 rounded-xl not-sm:flex items-center justify-center gap-2' asChild>
            <Link href='/settings/projetos/create' className=''>
              Publicar Projecto
              <ClipboardPlus />
            </Link>
          </Button>

          <div className="mb-24 mx-1 sm:mx-6">
            {UserProjects.length === 0 && (
              <>
                <div className="flex items-center justify-center min-h-[550px]">
                  <p className="text-muted-foreground">Nenhum Trabalho disponível ainda.</p>
                </div>
              </>
            )}

            {/* Tabs */}
            <Tabs defaultValue="OPEN" onValueChange={setStatus}>
              <TabsList className="grid grid-cols-3 w-full  max-w-md">
                <TabsTrigger value="OPEN">ABERTO</TabsTrigger>
                <TabsTrigger value="SELECTED">PENDENTE</TabsTrigger>
                <TabsTrigger value="CANCELLED">CANCELADO</TabsTrigger>
              </TabsList>

              <TabsContent value={status} className="grid w-full md:grid-cols-2 xl:grid-cols-3 gap-6 mt-6">
                {projetosFiltrados.length > 0 ? (
                  projetosFiltrados.map((project) => (
                    <ProjectCard project={project} loading={loading} handleDelete={handleDelete} isShow key={project.id} />
                  ))
                ) : (
                  <p className="text-muted-foreground text-center">Nenhum Job encontrado.</p>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </>
      )}
    </>
  )
}
