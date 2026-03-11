'use client'

import Image from "next/image"
import { X } from "lucide-react"
import { Button } from "../ui/button"
import { Dispatch, SetStateAction } from "react"
import { Dialog, DialogContent } from "../ui/dialog"
import { useImage } from "../shared/useImage"

interface iShowImageProps {
  // image: string
  // legenda: string

  // Open: boolean
  // setOpen: Dispatch<SetStateAction<boolean>>
}

export const ShowImage: React.FC<iShowImageProps> = () => {
  const { open, image, legend, closeImage } = useImage()

  return (
    <Dialog open={open} onOpenChange={() => closeImage()}>
      <DialogContent className="max-w-full w-screen h-screen p-0 m-0">
        <div className="relative w-full h-full">
          <Image
            src={image || '/placeholder.png'}
            alt={legend || ''}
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

            {/* <Button
              variant="outline"
              size="icon"
              className="bg-black/50 hover:bg-black/75 text-white border-none"
              onClick={closeImage}
              aria-label="Close expanded view"
            >
              <X className="h-6 w-6" />
            </Button> */}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}