"use client"

import { useEffect } from "react"
import { useParams } from "next/navigation"
import { useProjectStore } from "@/store/projetoStore"
import { Loader2 } from "lucide-react"
import ProjectEditShow from "@/components/perfis/projetos/projetoShow"



export default function ProjectEditPage() {
  const { projectId } = useParams()
  const { currentProject, getProjectById, externalLoading } = useProjectStore()

  useEffect(() => {
    getProjectById(projectId?.toString() || '')
  }, [getProjectById])

  if (externalLoading) {
    return <div className="flex items-center justify-center w-full h-screen" >
      <Loader2 className="w-32 h-32 text-primary animate-spin" />
    </div>
  }

  return (
    <>
      {currentProject ? (
        <ProjectEditShow projeto={currentProject} />
      ) : undefined}
    </>
  )
}

