'use client'

import { motion } from 'framer-motion'
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Facebook, Globe, ImageUp, Instagram, Linkedin, Pen, Settings, UserSquare2, X } from "lucide-react"
import Image from "next/image"
import { IUserAuth } from '@/types'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAvaliacao, useCategoryStore, useJobContractStore, useRedeSocialStore, useUserStore } from '@/store'
import { useEffect, useState } from 'react'
import { FreelaAviso, ShowImage } from '../layout'
import { Label } from '@radix-ui/react-label'
import { InputWithIcon } from '../lib'
import { NoticationWithTime } from '../SkillNotice'
import { Progress } from '../ui/progress'
import { MenuOptions, FreelaStatus } from '@/app/(dashboard)/client/component'
import { AvaliacaoList } from '@/app/(dashboard)/perfil/components'
import { ProjectCard } from './projetos/projectCard'

export interface IFreelaProps {
  userAuth: IUserAuth
  isNotOwner?: boolean
}

export default function ProfilePage({ userAuth, isNotOwner }: IFreelaProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [Open, setOpen] = useState(false)
  const [count, setCount] = useState(0)
  const [file, setFile] = useState<File | null>()
  const [previewURL, setPreviewURL] = useState<string | null>()

  const { updateUser } = useUserStore()
  const { redes, loading: loadingRedes } = useRedeSocialStore()
  const { userSkills, loading: loadingSkill } = useCategoryStore()
  const { MyJobs, Externalloading, getMyJobs } = useJobContractStore()
  const { getMyAvaliacao, loading: loadingAvaliacao } = useAvaliacao()


  useEffect(() => {
    if (userAuth?.id) getMyAvaliacao(userAuth.id)
  }, [userAuth?.id])

  useEffect(() => {
    if (userAuth?.role == 'FREELANCER') {
      getMyJobs(userAuth.id)
      return
    }

    if (userAuth?.role == 'CLIENTE') {
      getMyJobs(undefined, userAuth.id)
      return
    }
  }, [getMyJobs, userAuth?.id,])

  const handleFileChenge = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)

      const url = URL.createObjectURL(selectedFile)
      setPreviewURL(url)
    }
  }

  // const handleSaveImage = async () => {
  //   setLoading(true)
  //   if (file) {
  //     const imgLink = await image.imgUpload(file, 'users')
  //     if (imgLink) {
  //       userAuth.image ? image.deleteFile(userAuth.image) : null

  //       await updateUser({
  //         id: userAuth.id,
  //         role: userAuth.role,
  //         status: userAuth.status,
  //         name: userAuth.name,
  //         email: userAuth.email,
  //         image: imgLink,
  //         password: userAuth.password,
  //         createdAt: userAuth.createdAt,
  //         updatedAt: userAuth.updatedAt,
  //         emailVerified: userAuth.emailVerified,
  //         balance: userAuth.balance
  //       })

  //     }

  //     router.push('/entrar')
  //   }

  //   setLoading(false)
  // }

  const handleCancel = async () => {
    if (file) {
      setFile(null)
      setPreviewURL(null)
    }
  }

  const handleCount = (value: number) => {
    setInterval(() => {
      setCount(count => count + value)
    }, 500)
  }

  return (
    <>
      {count ? <Progress value={count} /> : undefined}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center w-full pb-20"
      >
        {/* {userAuth.image} */}
        {/* Banner de capa */}
        <div className="relative w-full h-60 bg-gray-300 overflow-visible">
          <Image
            src="/placeholder.png"
            alt="Banner de Capa"
            fill
            className="object-cover brightness-95"
          />

          {/* Imagem de perfil aparecendo pela metade */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="absolute left-8 -bottom-14 w-28 h-28 rounded-full border-4 border-white overflow-hidden shadow-lg"
          >
            <Image
              onClick={(e) => {
                e.preventDefault()
                setOpen(true)
              }}
              fill
              alt="Foto de Perfil"
              src={userAuth.image ? `${userAuth.image}` : '/images/favicon4.png'}
              className="object-cover"
              // placeholder='blur'
              priority
            />
          </motion.div>

          {!isNotOwner ? (
            <div className="absolute left-30 bottom-1.25">
              <FreelaAviso
                key={'freelaPictureSend'}
                Icon={Pen}
                isCancel
                cancel={handleCancel}
                // continuar={handleSaveImage}
                loading={loading}
                descricao={(
                  <>
                    {previewURL && file && (
                      <>
                        {file.type.startsWith('image/') ? (
                          <div className="flex items-center justify-center">
                            <img src={previewURL} alt="Imagem Do Projecto" className="w-64 rounded-full shadow" />
                          </div>
                        ) : file.type === 'application/pdf' ? (
                          <iframe src={previewURL} className="w-full h-[500px]:" />
                        ) : <p>Tipo de arquivo não suportado para preview.</p>}
                      </>
                    )}


                    <Label>Imagem de Perfil</Label>
                    <InputWithIcon icon={ImageUp} type="file" accept="image/*" onChange={handleFileChenge} />
                  </>
                )} />
            </div>
          ) : undefined}
        </div>


        <div className="w-full mt-20 px-6 gap-2 space-y-10">
          {/* Nome, função e botão */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className=""
          >
            <div>
              <h1 className="text-2xl font-bold">{userAuth.name}</h1>
              {/* {<p className="text-muted-foreground">{userAuth.pessoa?.nome + ' ' + userAuth.pessoa?.Apelido}</p>} */}
              <p className="flex gap-2">
                <UserSquare2 className='w-7 h-7 text-primary' />
                <Badge variant={'secondary'} className=''> {userAuth.role} </Badge>
              </p>
              <p className="text-sm mt-4 max-w-2xl">{userAuth.pessoa?.bio}</p>

              {isNotOwner ? undefined :
                <>
                  {!userAuth.pessoa?.id ?
                    <motion.div
                      animate={!userAuth.pessoa?.id ? { scale: [1, 1.05, 1] } : {}}
                      transition={{ duration: 0.6, repeat: 4 }}
                      className="flex items-center justify-start space-x-8"
                    >
                      <Button variant={'default'} className='my-10 p-5 rounded-xl' onClick={() => handleCount(50)}>
                        <Link href='/settings' className='flex items-center justify-center gap-2'>
                          Definições
                          <Settings />
                        </Link>
                      </Button>
                    </motion.div>
                    : <>
                      {/* Redes sociais */}
                      {isNotOwner
                        ? <>
                          {userAuth.pessoa.redes?.length
                            ?
                            <motion.div
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.8 }}
                              className='my-5'
                            >
                              <h2 className="text-xl font-semibold my-4">Redes Sociais</h2>
                              <div className="flex gap-4">
                                {userAuth.pessoa.redes.length ? userAuth.pessoa.redes.map(rede =>
                                  <Button variant="outline" size="icon">
                                    <Link href={rede.url} target='_blank'>
                                      {rede.tipo == 'X' && <X className="w-10 h-10" />}
                                      {rede.tipo == 'WebSite' && <Globe className="w-10 h-10" />}
                                      {rede.tipo == 'Facebook' && <Facebook className="w-10 h-10" />}
                                      {rede.tipo == 'LinkedIn' && <Linkedin className="w-10 h-10" />}
                                      {rede.tipo == 'Instagram' && <Instagram className="w-10 h-10" />}
                                    </Link>
                                  </Button>
                                ) : undefined}
                              </div>
                            </motion.div>
                            :
                            undefined
                          }
                        </>
                        : <>
                          {redes.length
                            ?
                            <motion.div
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.8 }}
                              className='my-5'
                            >
                              <h2 className="text-xl font-semibold my-4">Redes Sociais</h2>
                              <div className="flex gap-4">
                                {redes?.length ? redes.map(rede =>
                                  <Button variant="outline" size="icon">
                                    <Link href={rede.url} target='_blank'>
                                      {rede.tipo == 'X' && <X className="w-10 h-10" />}
                                      {rede.tipo == 'WebSite' && <Globe className="w-10 h-10" />}
                                      {rede.tipo == 'Facebook' && <Facebook className="w-10 h-10" />}
                                      {rede.tipo == 'LinkedIn' && <Linkedin className="w-10 h-10" />}
                                      {rede.tipo == 'Instagram' && <Instagram className="w-10 h-10" />}
                                    </Link>
                                  </Button>
                                ) : undefined}
                              </div>
                            </motion.div>
                            :
                            undefined
                          }
                        </>
                      }
                    </>
                  }
                </>
              }

              {isNotOwner ? undefined :
                <div className=''>
                  {!userAuth.pessoa?.id && <NoticationWithTime
                    shouldShow={true}
                    userName={userAuth.name}
                    onCTAClick={() => router.push('/settings')}
                    description='Para aumentar suas chances de conseguir jobs, registre suas informações agora mesmo. Só leva 1 minuto e pode mudar seu jogo.'
                    textButton='Configurar'
                  />}

                  {!userSkills.length && !loadingSkill && <NoticationWithTime
                    shouldShow={true}
                    userName={userAuth.name}
                    onCTAClick={() => router.push('/settings/skills')}
                    description='Para aumentar suas chances de conseguir jobs, registre suas skills agora mesmo. Só leva 1 minuto e pode mudar seu jogo.'
                    textButton='Adicionar Skills'
                  />}

                  {userAuth.pessoa?.id && !redes.length && !loadingRedes && <NoticationWithTime
                    shouldShow={true}
                    userName={userAuth.name}
                    onCTAClick={() => router.push('/settings/#redes')}
                    description='Para aumentar suas chances de conseguir jobs, registre suas Redes Sociais agora mesmo. Só leva 1 minuto e pode mudar seu jogo.'
                    textButton='Adicionar Redes'
                  />}
                </div>
              }

            </div>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {isNotOwner
              ? <div className="flex flex-wrap gap-2">
                {userAuth.pessoa?.id && userAuth.pessoa.UserSkill?.map(userSkill => (
                  <Badge key={userSkill.id} className={`${userSkill.skill.category.name == 'Desenvolvimento & Tecnologia' ? 'bg-green-700' : 'bg-gray-600'}`}>{userSkill.skill.name}</Badge>
                ))}
              </div>
              : <div className="flex flex-wrap gap-2">
                {userAuth.pessoa?.id && userSkills.map(userSkill => (
                  <Badge key={userSkill.id} className={`${userSkill.skill.category.name == 'Desenvolvimento & Tecnologia' ? 'bg-green-700' : 'bg-gray-600'}`}>{userSkill.skill.name}</Badge>
                ))}
              </div>
            }

            {/* {userAuth.pessoa.address?.id ? (<p className="text-muted-foreground flex items-center justify-start my-4">
            <MapPinCheckIcon className='w-9 h-9' />
            {`${userAuth.pessoa.address.rua}, ${userAuth.pessoa.address.bairro}, ${userAuth.pessoa.address.comuna}, ${userAuth.pessoa.address.municipio}, ${userAuth.pessoa.address.provincia}, ${userAuth.pessoa.address.pais}`}
          </p>) : undefined} */}
          </motion.div>

          {/* Estatisticas  */}
          {isNotOwner ? undefined : <FreelaStatus user={userAuth} />}

          {/* Menu Options */}
          {isNotOwner ? undefined : <MenuOptions isFreela />}

          {/* Avaliações */}
          <AvaliacaoList />

          {/* Projetos realizados */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="text-xl font-semibold mb-2">Projetos Realizados</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {MyJobs.map((item) => (
                <ProjectCard project={item.project} key={item.id} img isShow showOnly />
              ))}
            </div>
          </motion.div>

          <ShowImage Open={Open} setOpen={setOpen} image={userAuth.image || '/images/favicon4.png'} legenda={`Foto de perfil de ${userAuth.name}`} />
        </div>
      </motion.div>
    </>
  )
}
