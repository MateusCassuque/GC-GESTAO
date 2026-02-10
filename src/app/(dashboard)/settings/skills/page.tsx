'use client'

import { FreelaAviso } from "@/components/layout"
import SkillsSelector from "@/components/lib/skillsRegister"
import { useCategoryStore, useUserStore } from "@/store"
import { Skill, UserSkillStore } from "@/types"
import { Loader2, Settings2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { useCallback, useEffect, useState } from "react"
import { motion } from 'framer-motion'

export default function CategoryPage() {
  const { getSkillsByCategory, loading, skillsByCategory, createUserSkill, userSkills, getUseSkills } = useCategoryStore()
  const { currentUser } = useUserStore()
  const [Open, setOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    getSkillsByCategory()
  }, [getSkillsByCategory])


  const skills = useCallback(async (skills: Skill[]) => {
    const skillsDateFrom = skills.map(skill => {
      return {
        profileId: currentUser?.pessoa?.id || '',
        skillId: skill.id
      }
    })

    await createUserSkill(skillsDateFrom)
    getUseSkills(currentUser?.pessoa?.id || '')
    router.push('/entrar')
  }, [createUserSkill])

  useEffect(() => {
    if (!(currentUser?.pessoa?.address?.id || currentUser?.pessoa?.identidade?.id)) {
      return setOpen(true)
    }
    return setOpen(false)
  }, [currentUser])

  const cancelar = () => {
    router.push(`/perfil`)
  }

  const seguir = () => {
    router.push(`/settings`)
  }

  return (
    <>
      {loading ? <div className="flex items-center justify-center w-full h-screen">
        <Loader2 className="w-32 h-32 text-primary animate-spin" />
      </div> : (
        <div className="">
          <h2
            className={`text-md sm:text-2xl  flex items-center justify-center font-bold mb-10 bg-card p-5`}>
            <Settings2 className="w-7 h-7 mx-2" />
            S K L L S
          </h2>

          <div className="flex items-center justify-center w-full">

            {userSkills.length ?
              <SkillsSelector
                profileId={currentUser?.pessoa?.id}
                key={1}
                categories={skillsByCategory}
                userSkills={userSkills || []}
                onConfirm={skills}
              /> : <SkillsSelector
                key={2}
                categories={skillsByCategory}
                onConfirm={skills}
              />
            }
          </div>
        </div>
      )}

      <FreelaAviso
        open={Open}
        setOpen={setOpen}
        cancel={cancelar}
        titulo='Perfil incompleto'
        descricao={(
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}

          >
            <p className="text-center">Termine de configurar o Perfil, para poder Registrar o que sabes fazer <br /> </p>
          </motion.div>
        )}
        isContinuar
        continuar={seguir}
      />
    </>

  )
}
