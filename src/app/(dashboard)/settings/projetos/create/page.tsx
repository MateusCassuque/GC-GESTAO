'use client'

import { FreelaAviso } from "@/components/layout"
import ProjectForm from "@/components/perfis/projetos/projectForm"
import { useCategoryStore, useUserStore } from "@/store"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function ProjetosPage() {
  const { getSkillsByCategory, skillsByCategory } = useCategoryStore()
  const { currentUser, loading } = useUserStore()
  const [Open, setOpen] = useState(false)
  const router = useRouter()


  useEffect(() => {
    getSkillsByCategory()
  }, [getSkillsByCategory])


  useEffect(() => {
    if (!(currentUser?.pessoa?.address.id && currentUser?.pessoa.identidade.id)) {
      return setOpen(true)
    }
    return setOpen(false)
  }, [currentUser])

  const cancelar = () => {
    router.push(`/settings/projetos`)
  }

  const seguir = () => {
    router.push(`/settings`)
  }

  return (
    <>
      <FreelaAviso
        open={Open}
        setOpen={setOpen}
        cancel={cancelar}
        titulo='Perfil incompleto'
        descricao='Termine de configurar o Perfil, para poder cadastrar um trabalho 🐱‍💻.'
        isContinuar
        continuar={seguir}
      />

      {!loading &&
        <ProjectForm categorias={skillsByCategory} profileId={currentUser?.pessoa?.id || ''} />
      }

    </>
  )
}
