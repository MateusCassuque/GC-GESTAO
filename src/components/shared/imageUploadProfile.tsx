'use client'


import { motion } from "framer-motion"
import Image from "next/image"
import { FreelaAviso } from "./modalAviso"
import { Label } from "../ui/label"
import { InputWithIcon } from "../lib"
import { ImageUp, Pen } from "lucide-react"
import { useState } from "react"
import { useImage } from "./useImage"
import { ShowImage } from "../layout"
import {  uploadToCloudinary } from "@/db/user/cloudinary"
import { useStore, useUsers, useUserStore } from "@/store"
import { toast } from "sonner"

interface props {
    image?: string | null
    isBanner?: boolean
    isLogo?: boolean
}

export interface UploadedFile {
    file: File
    preview: string
    progress: number
    uploadedUrl?: string
}


export const UploadProfile: React.FC<props> = ({ image, isBanner, isLogo }) => {
    const { OpenImage } = useImage()
    const [file, setFile] = useState<File | null>()
    const [previewURL, setPreviewURL] = useState<string | null>()
    const [loading, setLoading] = useState(false)
    const { updateUser } = useUsers()
    const { currentUser } = useUserStore()
    const { currentStore, updateStore } = useStore()
    const [open, setOpen] = useState(false)

    const handleFileChenge = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0]
        if (selectedFile) {
            setFile(selectedFile)

            const url = URL.createObjectURL(selectedFile)
            setPreviewURL(url)
        }
    }

    // 🚀 Upload individual file
    const uploadSingleFile = async () => {
        try {
            setLoading(true)
            if (currentUser?.id && currentStore?.id && file) {

                const response = await uploadToCloudinary(file, 'tudoAqui')
                if (isLogo) {
                    const res = await updateStore(currentStore.id, {
                        logo: response.secure_url as string,
                        fileId: response.public_id as string,
                    })

                    if (res) {
                        handleCancel()
                        setOpen(false)
                    }
                } else {
                    const res = await updateUser(currentUser.id, {
                        image: response.secure_url as string,
                        fileId: response.public_id as string,
                    })

                    if (res) {
                        handleCancel()
                        setOpen(false)
                    }
                }
            } else {
                toast.warning('Arquivo ou IDs não fornecido, por favor actualiza a página')
            }
        } finally {
            setLoading(false)
        }
    }

    const handleCancel = async () => {
        if (file) {
            setFile(null)
            setPreviewURL(null)
        }
    }

    return (
        <>
            {/* Banner */}
            <div className={`${isBanner ? 'w-full h-60 overflow-visible rounded-b-2xl' : ''} relative`}>
                {isBanner ? <Image
                    src="/images/hero.jpg"
                    alt="Banner"
                    fill
                    className="object-cover brightness-95 rounded-b-2xl"
                /> : undefined}

                {/* Imagem de Perfil */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className={`${isBanner ? 'absolute left-8 -bottom-14' : 'relative'} w-28 h-28 rounded-full border-4 border-white overflow-hidden shadow-lg`}
                >
                    <Image
                        src={image ? image : `/placeholder.png`}
                        alt="Foto de Perfil"
                        fill
                        className="object-cover"
                        onClick={(e) => {
                            e.preventDefault()
                            OpenImage(image || '', 'Imagem do perfil')
                        }}
                    />
                </motion.div>
                {false ? undefined : <div className={`absolute ${isBanner ? 'left-32 bottom-1.25' : 'bottom-17 left-20'}`}>
                    <FreelaAviso
                        key={'clientPictureSend'}
                        Icon={Pen}
                        type="ghost"
                        setOpen={setOpen}
                        open={open}
                        isCancel
                        cancel={handleCancel}
                        continuar={() => uploadSingleFile()}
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

            <ShowImage />
        </>
    )
}