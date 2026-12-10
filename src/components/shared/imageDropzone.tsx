'use client'

import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion } from 'framer-motion'
import { ImageIcon, X } from 'lucide-react'
import { UploadedFile } from './propertyImagesStep'

interface ImageDropzoneProps {
    images: UploadedFile[]
    onAddImages: (files: File[]) => void
    onRemoveImage: (index: number) => void
}

export function ImageDropzone({ images, onAddImages, onRemoveImage }: ImageDropzoneProps) {
    const onDrop = useCallback((acceptedFiles: File[]) => {
        onAddImages(acceptedFiles)
    }, [onAddImages])

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/*': []
        },
        multiple: true
    })

    return (
        <>
            <div
                {...getRootProps()}
            >
                <motion.div
                    className={`flex h-60 w-full cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition-colors ${isDragActive ? 'border-primary bg-primary/10' : 'border-border bg-card/60 hover:border-primary/40 hover:bg-card'
                        }`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                >
                    <input {...getInputProps()} />
                    <ImageIcon className="mb-2 h-10 w-10 text-muted-foreground" />
                    <p className="text-center text-sm text-muted-foreground">
                        {isDragActive ? 'Solte as imagens aqui…' : 'Arraste ou clique para adicionar imagens'}
                    </p>
                </motion.div>
            </div>

            {images.length > 0 && (
                <>
                    {/* <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-4">
            {images.map((file, index) => (
              <ImagePreviewCard
                key={index}
                src={URL.createObjectURL(file)}
                index={index}
                onRemove={onRemoveImage}
              />
            ))}
          </div> */}

                    {/* Pré-visualização */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-10">
                        {images.map((image, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="relative border rounded-xl overflow-hidden"
                            >
                                {image.file.type.startsWith('image/') ? (
                                    <img src={image.preview} alt="" className="object-cover w-full h-40" />
                                ) : (
                                    <div className="flex h-40 items-center justify-center bg-muted text-sm">
                                        {image.file.name}
                                    </div>
                                )}

                                <button
                                    onClick={() => onRemoveImage(i)}
                                    className="absolute top-2 right-2 bg-black/40 rounded-full p-1 text-white"
                                >
                                    <X size={16} />
                                </button>

                                {image.progress > 0 && image.progress < 100 && (
                                    <div className="absolute bottom-0 left-0 h-2 w-full bg-muted">
                                        <motion.div
                                            className="h-2 bg-blue-600"
                                            initial={{ width: 0 }}
                                            animate={{ width: `${image.progress}%` }}
                                        />
                                    </div>
                                )}

                                {image.progress === 100 && (
                                    <div className="absolute bottom-0 left-0 w-full bg-green-600 text-white text-xs py-1 text-center">
                                        Concluído
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>

                </>
            )}

        </>
    )
}
