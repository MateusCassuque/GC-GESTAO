'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { ChevronLeft, ImagePlus, Loader2, Send, Trash2 } from 'lucide-react'
import { getCloudinarySignature } from '@/db/user/cloudinary'
import ImagesShow from './imagesShow'
import { ImageDropzone } from './imageDropzone'
import { useStockMovement } from '@/store/stock/useStockModal'
import { useStock } from '@/store'

export interface UploadedFile {
    file: File
    preview: string
    progress: number
    uploadedUrl?: string
}


export default function PropertyImagesStep() {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSendImage, setIsSendImage] = useState(false)
    const [images, setImages] = useState<UploadedFile[]>([])
    const [imagesP, setImagesP] = useState<string[]>([])
    const { product, closeModal } = useStockMovement()
    const { createImages } = useStock()

    useEffect(() => {
        if (product?.productImages?.length) {

            const imgs = product.productImages.map(img => {
                return img.url
            })

            setImagesP(imgs)
        }
    }, [product])

    // 🔥 Handle upload all
    const handleUploadAll = async () => {
        if (!images.length) {
            return toast.error('Adiciona imagens, antes de salvar.')
        }

        setIsSubmitting(true)
        try {
            for (let i = 0; i < images.length; i++) {
                await uploadSingleFile(images[i], i)
            }

            alert('Todos os arquivos foram enviados com sucesso!')
        } catch (err) {
            console.error(err)
            alert('Erro ao enviar um ou mais arquivos.')
        } finally {
            setIsSubmitting(false)
        }
    }

    // 🚀 Upload individual file
    const uploadSingleFile = async (f: UploadedFile, index: number) => {
        const { timestamp, signature, apiKey, cloudName } = await getCloudinarySignature()
        const formData = new FormData()
        formData.append('file', f.file)
        formData.append('api_key', apiKey)
        formData.append('timestamp', timestamp.toString())
        formData.append('signature', signature)
        formData.append('upload_preset', 'unsigned')

        return new Promise<void>((resolve, reject) => {
            const xhr = new XMLHttpRequest()
            xhr.open('POST', `https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`)

            xhr.upload.onprogress = (e) => {
                if (e.lengthComputable) {
                    const percent = Math.round((e.loaded / e.total) * 100)
                    setImages((prev) => {
                        const copy = [...prev]
                        copy[index].progress = percent
                        return copy
                    })
                }
            }

            xhr.onload = async () => {
                if (xhr.status === 200) {
                    const response = JSON.parse(xhr.responseText)

                    await createImages(
                        response.secure_url as string,
                        response.public_id as string,
                        product?.id || '',
                        index
                    )

                    setImages((prev) => {
                        const copy = [...prev]
                        copy[index].uploadedUrl = response.secure_url
                        return copy
                    })

                    resolve()
                } else reject(xhr.responseText)
            }

            xhr.onerror = reject
            xhr.send(formData)
        })
    }


    function handleImageChange(files: File[]) {
        if (!files) return
        const selectedFiles = Array.from(files)

        // Limitar max 2 arquivos
        if (selectedFiles.length + images.length > 4) {
            toast.warning('Você pode enviar no máximo 4 imagens por vez')
            return
        }

        // Filtrar só imagens
        const filtered = selectedFiles.filter((file) =>
            file.type.startsWith('image/')
        )

        // Registrar images, preview e progress da imagens
        const imagesUpload = filtered.map((file) => {
            return {
                file,
                preview: URL.createObjectURL(file),
                progress: 0,
            }
        })

        setImages((prev) => [...prev, ...imagesUpload])
    }

    // Para remover imagem do preview
    function removeImage(index: number) {
        setImages((prev) => prev.filter((_, i) => i !== index))
    }

    return (
        <motion.section
            key="step2"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.4 }}
            className="space-y-4 mx-2"
            id='imagens da propriedade'
        >

            {/* <div className="absolute bottom-0 left-0 w-full h-2 bg-gray-200">
        <motion.div
          className="h-2 bg-blue-600"
          initial={{ width: 0 }}
          animate={{ width: `${50}%` }}
        />
      </div> */}

            {product?.productImages?.length && isSendImage
                ?
                // Se existir imagens na propriedade
                <>

                    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden ">
                        {/* <h2 className={``}> Imagens da Propriedade {'currentCasa.titulo'}</h2> */}
                        <div className="w-full sm:w-[55%] mx-2 my-28">
                            <Button className='my-4 w-full' onClick={() => {
                                setIsSendImage(true)
                            }}> Adicionar Imagens <ImagePlus /> </Button>

                            <ImagesShow images={product?.productImages} />
                        </div>
                    </div>
                </>
                :
                // Se não existir imagens na propriedade
                <>
                    <div className="relative  w-full overflow-hidden ">
                        <h2 className={`text-lg sm:text-2xl   text-start w-full`}> Adicionar Imagens</h2>
                        <div className=" w-full my-28">
                            <ImageDropzone
                                images={images}
                                onAddImages={handleImageChange}
                                onRemoveImage={removeImage}
                            />

                            <div className="flex my-10 items-center justify-between w-full">
                                {isSendImage
                                    ?
                                    <Button
                                        disabled={isSubmitting}
                                        className="p-2 rounded-xl"
                                        variant={'outline'}
                                        onClick={() => {
                                            setIsSendImage(false)
                                        }}
                                    >
                                        <ChevronLeft />
                                        Cancelar
                                    </Button>
                                    :
                                    <Button
                                        disabled={isSubmitting}
                                        className="p-2 rounded-xl"
                                        variant={'outline'}
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            e.preventDefault()
                                            closeModal()
                                        }}
                                    >
                                        <ChevronLeft />
                                        Voltar
                                    </Button>
                                }

                                <Button
                                    onClick={handleUploadAll}
                                    disabled={isSubmitting}
                                    className="p-2 rounded-Xl"
                                >
                                    {isSubmitting ? 'Enviando...' : 'Enviar'}
                                    {isSubmitting ? <Loader2 className='animate-spin' /> : <Send />}
                                </Button>
                            </div>
                        </div>

                    </div>
                </>
            }


        </motion.section>
    )
}
