'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { ChevronLeft, ImagePlus, Loader2, Send } from 'lucide-react'
import { getCloudinarySignature, uploadToCloudinary } from '@/db/user/cloudinary'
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
    const { product, closeModal } = useStockMovement()
    const { createImages } = useStock()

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
        const response = await uploadToCloudinary(f.file, 'tudoAqui/produtos')
        const res = await createImages(
            response.secure_url as string,
            response.public_id as string,
            product?.id || '',
            index
        )

        if (res) closeModal()

        setImages((prev) => {
            const copy = [...prev]
            copy[index].uploadedUrl = response.secure_url
            return copy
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

                    <div className="relative flex min-h-[50dvh] w-full items-center justify-center overflow-hidden py-4">
                        {/* <h2 className={``}> Imagens da Propriedade {'currentCasa.titulo'}</h2> */}
                        <div className="mx-2 my-6 w-full min-w-0 sm:my-10 sm:w-[80%] lg:w-[55%]">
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
                        <div className="my-6 w-full sm:my-10">
                            <ImageDropzone
                                images={images}
                                onAddImages={handleImageChange}
                                onRemoveImage={removeImage}
                            />

                            <div className="my-6 flex w-full flex-wrap items-center justify-between gap-3 sm:my-10">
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
