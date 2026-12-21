"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, X, Download } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import {  IProductImagetore } from "@/types/image"
import { QuetionDialog } from "./quetionDialog"

interface IImagesShowProps {
    images: IProductImagetore[]
    owner?: boolean
}

export default function ImagesShow({ images, owner }: IImagesShowProps) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0)
    const [isExpanded, setIsExpanded] = useState(false)
    const [isDelete, setIsDelete] = useState(false)

    const nextImage = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length)
    }

    const prevImage = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length)
    }

    const downloadImage = async () => {
        const image = images[0]
        const response = (await fetch(image.url, { mode: 'no-cors' }))
        const blob = await response.blob()
        console.log(blob)
        const url = window.URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = `house-image-${currentImageIndex + 1}.jpg`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        window.URL.revokeObjectURL(url)
    }

    const deleteImage = async (image: IProductImagetore) => {
        alert(image.fileId)
    }


    return (
        <div>
            {images.length ? (
                <>
                    <div className="relative aspect-video">
                        <Image
                            src={images[currentImageIndex].url}
                            alt={images[currentImageIndex].productId}
                            fill
                            className="object-cover rounded-md cursor-pointer"
                            onClick={() => setIsExpanded(true)}
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                        <Button
                            variant="outline"
                            size="icon"
                            className="absolute left-2 top-1/2 transform -translate-y-1/2"
                            onClick={prevImage}
                            aria-label="Previous image"
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <Button
                            variant="outline"
                            size="icon"
                            className="absolute right-2 top-1/2 transform -translate-y-1/2"
                            onClick={nextImage}
                            aria-label="Next image"
                        >
                            <ChevronRight className="h-4 w-4" />
                        </Button>

                        {/* Bottun delete */}
                        {owner ?
                            <Button
                                variant="destructive"
                                size="icon"
                                className="absolute right-1 top-5 transform -translate-y-1/2"
                                onClick={() => { setIsDelete(true) }}
                                aria-label="Next image"
                            >
                                <X className="h-4 w-4" />
                            </Button> : undefined
                        }

                        {/* Quetion Modal */}
                        <QuetionDialog
                            title="Eliminar Imagem"
                            description="Tem a certeza que pretende Eliminar está imagem ?"
                            open={isDelete}
                            key={images[currentImageIndex].fileId}
                            notText="Não"
                            yesText="Sim"
                            yesVariant="destructive"
                            onNot={() => { setIsDelete(!isDelete) }}
                            onYes={() => { deleteImage(images[currentImageIndex]) }}
                        />
                    </div>

                    <div className="flex space-x-2 overflow-x-auto py-2">
                        {images.map((image, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentImageIndex(index)}
                                className={`shrink-0 ${index === currentImageIndex ? "ring-2 ring-primary" : ""
                                    }`}
                                aria-label={`View image ${index + 1}`}
                            >
                                <Image
                                    src={image.url}
                                    alt={image.productId}
                                    width={80}
                                    height={60}
                                    className="object-cover rounded-sm"
                                />
                            </button>
                        ))}
                    </div>
                </>
            ) : (
                <div>
                    <Image
                        src='/placeholder.png'
                        alt='Imagem KShop'
                        className="object-cover rounded-md cursor-pointer"
                        onClick={() => setIsExpanded(true)}
                        width={400} height={300}
                    />
                </div>
            )}

            <Dialog open={isExpanded} onOpenChange={setIsExpanded}>
                {images.length ? (
                    <DialogContent className="m-0 h-dvh max-h-dvh w-screen max-w-full overflow-hidden p-0">
                        <div className="relative w-full h-full bg-black">
                            <Image
                                src={images[currentImageIndex].url}
                                alt={images[currentImageIndex].productId}
                                fill
                                className="object-contain"
                                sizes="100vw"
                            />
                            <div className="absolute top-10 right-4 flex gap-2 z-10">
                                <Button
                                    variant="outline"
                                    size="icon"
                                    className="bg-black/50 hover:bg-black/75 text-white border-none"
                                    onClick={downloadImage}
                                    aria-label="Download image"
                                >
                                    <Download className="text-primary" />
                                </Button>

                                <Button
                                    variant="outline"
                                    size="icon"
                                    className="bg-black/50 hover:bg-black/75 text-white border-none"
                                    onClick={() => setIsExpanded(false)}
                                    aria-label="Close expanded view"
                                >
                                    <X />
                                </Button>
                            </div>
                            <Button
                                variant="outline"
                                size="icon"
                                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 hover:bg-black/75 text-white border-none"
                                onClick={prevImage}
                                aria-label="Previous image"
                            >
                                <ChevronLeft className="h-6 w-6" />
                            </Button>
                            <Button
                                variant="outline"
                                size="icon"
                                className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 hover:bg-black/75 text-white border-none"
                                onClick={nextImage}
                                aria-label="Next image"
                            >
                                <ChevronRight className="h-6 w-6" />
                            </Button>
                            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white bg-black/50 px-4 py-2 rounded-full">
                                {currentImageIndex + 1} / {images.length}
                            </div>
                        </div>
                    </DialogContent>
                ) : (
                    <div>
                        <DialogContent className="m-0 h-dvh max-h-dvh w-screen max-w-full overflow-hidden p-0">
                            <div className="relative w-full h-full bg-black">
                                <Image
                                    src='/placeholder.png'
                                    alt='Logo da Gota D SOl'
                                    fill
                                    className="object-contain"
                                    sizes="100vw"
                                />
                                <div className="absolute top-4 right-4 flex gap-2 z-10">
                                    {/* <Button
                    variant="outline"
                    size="icon"
                    className="bg-black/50 hover:bg-black/75 text-white border-none"
                    onClick={downloadImage}
                    aria-label="Download image"
                  >
                    <Download className="h-6 w-6" />
                  </Button> */}

                                    <Button
                                        variant="outline"
                                        size="icon"
                                        className="bg-black/50 hover:bg-black/75 text-white border-none"
                                        onClick={() => setIsExpanded(false)}
                                        aria-label="Close expanded view"
                                    >
                                        <X className="h-6 w-6" />
                                    </Button>
                                </div>
                            </div>
                        </DialogContent>
                    </div>
                )}
            </Dialog>
        </div>
    )
}

