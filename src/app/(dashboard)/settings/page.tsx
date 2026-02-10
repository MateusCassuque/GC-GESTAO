'use client'

import { useState } from "react"
import Confirmacao from "@/components/lib/confirmacao"
import { useProfileStore, useUserStore } from "@/store"
import { Loader2, Settings2 } from "lucide-react"
import StepOne from "@/components/perfis/profile-steps/StepOne"
import StepTwo from "@/components/perfis/profile-steps/StepTwo"
import StepThree from "@/components/perfis/profile-steps/StepThree"
import { RedeSocialList, RedeSocialModal } from "@/components/perfis"

export default function ConfigurarPerfil() {
  const [step, setStep] = useState(1)
  const { currentUser, loading } = useUserStore()
  const { profile } = useProfileStore()
  const [openModal, setOpenModal] = useState(false)

  return (
    <>
      {
        loading ? (
          <div className="flex items-center justify-center w-full h-screen" >
            <Loader2 className="w-32 h-32 text-primary animate-spin" />
          </div>
        ) : (
          <div className="mx-auto">

            {step != 4 && <h2 className={`text-md sm:text-2xl font-bold mb-4 border-b shadow-md bg-card flex items-center justify-center p-5`}> <Settings2 className="mx-2" /> {('D e f i n i ç õ e s').toUpperCase()}</h2>}

            <div className="max-w-2xl mx-auto">
              {currentUser?.pessoa?.id ? (
                <>
                  <StepOne onNext={() => setStep(2)} edit profile={{
                    nome: currentUser.pessoa.nome,
                    apelido: currentUser.pessoa.Apelido,
                    telefone: currentUser.pessoa.telefone,
                    nacionalidade: currentUser.pessoa.pais,
                    genero: currentUser.pessoa.genero,
                    userId: currentUser.id,
                    profileId: currentUser.pessoa.id,
                  }} />

                  <StepTwo onNext={() => setStep(3)} onBack={() => setStep(1)} edit profile={{
                    rua: currentUser.pessoa.address?.rua,
                    bairro: currentUser.pessoa.address?.bairro,
                    comuna: currentUser.pessoa.address?.comuna,
                    municipio: currentUser.pessoa.address?.municipio,
                    provincia: currentUser.pessoa.address?.provincia,
                    pais: currentUser.pessoa.address?.pais,
                    id: currentUser.pessoa.address?.id,
                  }} />

                  <StepThree onNext={() => setStep(4)} onBack={() => setStep(2)} edit profile={{
                    userId: currentUser.id,
                    bio: currentUser.pessoa.bio,
                    iId: currentUser.pessoa.identidade?.id,
                    tipo: currentUser.pessoa.identidade?.tipo,
                    numero: currentUser.pessoa.identidade?.numero,
                    profileId: currentUser.pessoa.id
                  }} />

                  <RedeSocialList profileId={currentUser.pessoa.id} />
                  <RedeSocialModal
                    open={openModal}
                    onClose={() => setOpenModal(false)}
                    profileId={currentUser.pessoa.id}
                  />
                </>
              ) : (
                <>
                  {step === 1 && <StepOne onNext={() => setStep(2)} profile={{
                    ...profile,
                    userId: undefined
                  }} />}
                  {step === 2 && <StepTwo onNext={() => setStep(3)} onBack={() => setStep(1)} profile={profile} />}
                  {currentUser?.id && (
                    <>
                      {step === 3 && <StepThree onNext={() => setStep(4)} onBack={() => setStep(2)} profile={{
                        ...profile,
                        userId: currentUser.id,
                      }} />}
                    </>
                  )}
                  {step === 4 && <Confirmacao perfil />}
                </>
              )}
            </div>
          </div>
        )
      }
    </>
  )
}
