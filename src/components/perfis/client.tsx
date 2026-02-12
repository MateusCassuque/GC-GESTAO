'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { IFreelaProps, ProjectCard } from '.'
import { InputWithIcon } from '../lib'
import { motion } from 'framer-motion'
import { FreelaAviso, LogoLoading, ShowImage } from '../layout'
import { useRouter } from 'next/navigation'
import { Label } from '@radix-ui/react-label'
import { Button } from '@/components/ui/button'
import { NoticationWithTime } from '../SkillNotice'
import { useProjectStore } from '@/store/projetoStore'
import { useAvaliacao, useRedeSocialStore, useUserStore } from '@/store'
import { Instagram, Linkedin, Globe, Settings, Facebook, X, ClipboardPlus, ImageUp, Pen, User } from 'lucide-react'
import { Badge } from '../ui/badge'
import { Progress } from '../ui/progress'
import { MenuOptions, JobsProjectsList } from '@/app/(dashboard)/client/component'
import { AvaliacaoList } from '@/app/(dashboard)/perfil/components'

export default function ClientProfile({ userAuth, isNotOwner }: IFreelaProps) {
  const router = useRouter()
  const [count, setCount] = useState(0)
  const { redes, loading: loadingRedes } = useRedeSocialStore()
  const { getProjects } = useProjectStore()
  const { updateUser } = useUserStore()
  const [loading, setLoading] = useState(false)
  const [Open, setOpen] = useState(false)

  const [file, setFile] = useState<File | null>()
  const [previewURL, setPreviewURL] = useState<string | null>()
  const { getMyAvaliacao } = useAvaliacao()

  useEffect(() => {
    if (userAuth?.id) getMyAvaliacao(userAuth.id)
  }, [userAuth?.id, loading])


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

  //     router.refresh()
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

  useEffect(() => {
    if (userAuth.pessoa?.id && userAuth.role != 'FREELANCER') {
      getProjects(userAuth.pessoa.id)
    }
  }, [getProjects, userAuth.id])

  return (
    <>
      {count ? <Progress value={count} /> : undefined}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center w-full pb-20"
      >

        {/* Banner */}
        <div className="relative w-full h-60 overflow-visible rounded-b-2xl">
          <Image
            src="/placeholder.png"
            alt="Banner"
            fill
            className="object-cover brightness-95 rounded-b-2xl"
          />

          {/* Imagem de Perfil */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute left-8 -bottom-14 w-28 h-28 rounded-full border-4 border-white overflow-hidden shadow-lg"
          >
            <Image
              src={userAuth.image ? userAuth.image : `/images/mossa.jpg`}
              alt="Foto de Perfil"
              fill
              className="object-cover"
              onClick={(e) => {
                e.preventDefault()
                setOpen(true)
              }}
            />
          </motion.div>

          {isNotOwner ? undefined : <div className="absolute left-30 bottom-1.25">
            <FreelaAviso
              key={'clientPictureSend'}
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
          </div>}
        </div>

        {/* Info Cliente */}
        <div className="mt-20 w-full gap-2 px-2 sm:px-6">
          <h1 className="text-2xl font-bold">{userAuth.name}</h1>
          {/* <p className="text-muted-foreground">{userAuth.pessoa?.nome + ' ' + userAuth.pessoa?.Apelido}</p> */}
          <p className="flex gap-2">
            <User className='w-7 h-7 text-primary' />
            <Badge variant={'secondary'} className=''> {userAuth.role} </Badge>
          </p>
          <p className="text-sm mt-2 max-w-2xl">{userAuth.pessoa?.bio}</p>


          {/* Redes sociais */}
          <div className="w-full flex flex-col justify-start py-6">
            {isNotOwner
              ? <>
                {userAuth.pessoa?.redes
                  ?
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className='mx-2'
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
                    className='mx-4'
                  >
                    <h2 className="text-xl font-semibold my-4">Redes Sociais</h2>
                    <div className="flex gap-4">
                      {redes?.length ? redes.map((rede) => {
                        return (
                          <Button variant="outline" size="icon">
                            <Link href={rede.url} target='_blank'>
                              {rede.tipo == 'X' && <X className="w-10 h-10" />}
                              {rede.tipo == 'WebSite' && <Globe className="w-10 h-10" />}
                              {rede.tipo == 'Facebook' && <Facebook className="w-10 h-10" />}
                              {rede.tipo == 'LinkedIn' && <Linkedin className="w-10 h-10" />}
                              {rede.tipo == 'Instagram' && <Instagram className="w-10 h-10" />}
                            </Link>
                          </Button>
                        )
                      }
                      ) : undefined}
                    </div>
                  </motion.div>
                  :
                  undefined
                }
              </>
            }

          </div>

          {/* Menu e List options */}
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
                      <Settings />
                      Definições
                    </Link>
                  </Button>
                </motion.div>
                : <motion.div
                  animate={!userAuth.pessoa?.id ? { scale: [1, 1.05, 1] } : {}}
                  transition={{ duration: 0.6, repeat: 4 }}
                  className=""
                >
                  <MenuOptions />
                </motion.div>}
            </>
          }
        </div>

        {/* Avaliações */}
        <AvaliacaoList />

        {/* Notificacoes do usuario */}
        {isNotOwner ? undefined :
          <div className="">
            {!userAuth.pessoa?.id && <NoticationWithTime
              shouldShow={true}
              userName={userAuth.name}
              onCTAClick={() => router.push('/settings')}
              description='Para aumentar suas chances de conseguir Freela, registre suas informações agora mesmo. Só leva 1 minuto e pode mudar seu jogo.'
              textButton='Configurar'
            />}

            {!userAuth.pessoa?.id && !redes.length && !loadingRedes && <NoticationWithTime
              shouldShow={true}
              userName={userAuth.name}
              onCTAClick={() => router.push('/settings/#redes')}
              description='Para aumentar suas chances de conseguir Freela, registre suas Redes Sociais agora mesmo. Só leva 1 minuto e pode mudar seu jogo.'
              textButton='Adicionar Redes'
            />}
          </div>
        }

        {/* Projetos Publicados */}
        <JobsProjectsList isJob isProject />

        <ShowImage Open={Open} setOpen={setOpen} legenda={`Imagem do perfil de ${userAuth.name}`} image={userAuth.image || '/images/mossa.jpg'} />
      </motion.div>
    </>
  )
}
