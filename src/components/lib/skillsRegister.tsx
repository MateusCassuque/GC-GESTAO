'use client'

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowLeft, ArrowRight, BadgePlus, Edit, Loader2, Save, SaveAll, Settings2, Trash2, X } from "lucide-react"
import { Combobox } from "../ui/combobox"
import { skillsByCategory as CategoryWithSkills, Skill, UserSkill } from "@/types"
import { useCategoryStore } from "@/store"
import { useRouter } from "next/navigation"

interface Props {
  categories: CategoryWithSkills[]
  onConfirm: (skills: Skill[]) => void
  userSkills?: UserSkill[]
  profileId?: string
  skillsOnly?: boolean
  prevStep?: () => void
}

export default function SkillsSelector({ categories, onConfirm, userSkills, profileId, skillsOnly, prevStep }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryWithSkills | null>(null)
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null)
  const [skills, setSkills] = useState<Skill[]>([])
  const [editar, setEditar] = useState(false)
  const { UpdateUserSkill, internalLoading, getUseSkills } = useCategoryStore()

  const route = useRouter()

  const addSkill = () => {
    if (selectedSkill && !skills.find(s => s.id === selectedSkill.id)) {
      setSkills(prev => [...prev, selectedSkill])
      setSelectedSkill(null)
    }
  }

  const removeSkill = (skillId: string) => {
    setSkills(prev => prev.filter(s => s.id !== skillId))
  }

  const cancelar = () => {
    if (userSkills) {
      const allUserSkills: Skill[] = []
      userSkills.map((userSkill) => {
        allUserSkills.push({
          id: userSkill.skill.id,
          categoryId: userSkill.skill.categoryId,
          name: userSkill.skill.name,
        })
      })
      setSkills(allUserSkills)
    }
    setEditar(!editar)
  }

  useEffect(() => {
    if (userSkills) {
      const allUserSkills: Skill[] = []
      userSkills.map((userSkill) => {
        allUserSkills.push({
          id: userSkill.skill.id,
          categoryId: userSkill.skill.categoryId,
          name: userSkill.skill.name,
        })
      })
      setSkills(allUserSkills)
    }
  }, [userSkills, setSkills])


  useEffect(() => {
    if (userSkills) {
      setEditar(true)
    }
  }, [setEditar, userSkills])

  const onSave = async (skillsSeletede: Skill[]) => {
    if (profileId) {
      const skillsDateFrom = skillsSeletede.map(skill => {
        return {
          profileId: profileId || '',
          skillId: skill.id
        }
      })
      console.log(skillsDateFrom)
      await UpdateUserSkill(profileId, skillsDateFrom)
      getUseSkills(profileId)
      setEditar(true)
      route.refresh()
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className=""
    >
        {/* {!skillsOnly ?
          <h2
            className={`text-2xl  flex items-center justify-center font-bold mb-10 bg-card p-5`}>
            <Settings2 className="w-7 h-7 mx-2" />
            S K L L S
          </h2> : undefined} */}


        {(!editar || skillsOnly) && <div className="">
          {!skillsOnly ?
            <h3 className="text-xl my-8 font-bold">
              Selecione suas Skills
            </h3> :
            undefined}
          {/* Combobox de Categoria */}

          <div>
            {!skillsOnly ? <label className="block text-sm font-medium my-2">Categoria</label> : undefined}

            <Combobox
              key={1}
              options={categories.map(c => ({ label: c.name, value: c.id }))}
              value={selectedCategory?.id || ""}
              onValueChange={(categoryId) =>
                setSelectedCategory(categories.find(c => c.id === categoryId) || null)
              }
              overflow
              placeholder={skillsOnly ? "Escolha a categoria do Projecto" : "Escolha uma categoria"}
            />
          </div>

          {/* Combobox de Skill */}
          {selectedCategory && (
            <div>
              {!skillsOnly ? <label className="block text-sm font-medium mb-1">Skill</label> : undefined}
              <div className={`${skillsOnly ? 'my-10' : 'flex gap-2'} mt-5`}>
                <Combobox
                  key={2}
                  options={selectedCategory.skills.map(skill => ({
                    label: skill.name,
                    value: skill.name
                  }))}
                  value={selectedSkill?.name || ""}
                  onValueChange={(skillId) =>
                    setSelectedSkill(
                      selectedCategory.skills.find(s => s.name === skillId) || null
                    )
                  }
                  placeholder={skillsOnly ? "Abilidades Exigidas" : "Digite ou selecione uma skill"}
                  overflow
                />
                <Button type="button" onClick={addSkill} size={`${skillsOnly ? 'lg' : 'icon'}`} className={`${skillsOnly ? 'flex items-center justify-center m-4' : ''}`}>
                  {skillsOnly ? 'Adicionar' : undefined}
                  <BadgePlus className="w-7 h-w-7" />
                </Button>
              </div>
            </div>
          )}
        </div>}

        {/* Skills Selecionadas */}
        {skills.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-wrap max-w-[250px] gap-2 mt-2"
          >
            {skills.map((skill) => (
              <motion.span
                key={skill.id}
                className={`flex items-center justify-center ${editar ? 'bg-secondary text-black dark:text-white' : 'bg-primary text-white '} px-3 py-1 rounded-full text-sm`}
                whileHover={{ scale: 1.05 }}
              >
                {skill.name}
                {(!editar || skillsOnly) ?
                  <X
                    className="ml-2 cursor-pointer w-4 h-4"
                    onClick={() => removeSkill(skill.id)}
                  /> :
                  <p className="ml-2">✔</p >}
              </motion.span>
            ))}
          </motion.div>
        )}

        {(!userSkills || skillsOnly) ?
          <div className="flex justify-between mt-10">
            {skillsOnly ?
              <Button
                onClick={(e) => {
                  e.preventDefault()
                  prevStep?.()
                }}
                variant={'outline'} >
                <ArrowLeft />
                Voltar
              </Button>
              : undefined}

            <Button
              onClick={(e) => {
                e.preventDefault()
                onConfirm(skills)
              }}
              disabled={internalLoading}>

              {!skillsOnly ? 'Finalizar' : 'Próximo'}
              {internalLoading ? <Loader2 className="animate-spin" /> : (
                <>
                  {skillsOnly ? <ArrowRight /> : <SaveAll />}
                </>
              )}
            </Button>
          </div> :
          <div className="flex space-x-2 justify-end mt-4">
            {!editar ? (
              <>
                <Button disabled={internalLoading} onClick={() => cancelar()} variant={'destructive'} className="flex items-center justify-center space-x-2">
                  Cancelar
                  <Trash2 />
                </Button>
                <Button disabled={internalLoading} onClick={() => onSave(skills)} variant={'secondary'} className="flex items-center justify-center space-x-2">
                  Salvar
                  {internalLoading ? <Loader2 className="animate-spin" /> : <SaveAll />}
                </Button>
              </>
            ) : <Button onClick={() => setEditar(!editar)} variant={'default'} className="flex items-center justify-center space-x-2">
              Editar
              <Edit />
            </Button>}
          </div>}
    </motion.div>
  )
}
