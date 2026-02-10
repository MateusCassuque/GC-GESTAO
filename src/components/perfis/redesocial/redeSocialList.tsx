"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Trash2, Pencil } from "lucide-react"
import { motion } from "framer-motion"
import { useRedeSocialStore } from "@/store"
import { RedeSocialModal } from "./redeSocialModal"

export function RedeSocialList({ profileId }: { profileId: string }) {
  const { redes, removeRede } = useRedeSocialStore()
  const [selectedRede, setSelectedRede] = useState<null | typeof redes[0]>(null)
  const [openModal, setOpenModal] = useState(false)

  const handleDelete = async (id: string) => {
    await removeRede(id)
  }

  const openEditModal = (rede: typeof redes[0]) => {
    setSelectedRede(rede)
    setOpenModal(true)
  }

  return (
    <div className="space-y-3 mx-2 border rounded-3xl mb-20 p-4" id="#redes">
      <h2 className={`text-2xl font-bold mb-4 border-b text-primary mx-4 mt-4`}>Redes Sociais</h2>
      <Button onClick={() => setOpenModal(true)} className="mx-4 mt-4" >+ Adicionar Rede Social</Button>

      {redes
        // .filter((rede) => rede.profileId === profileId)
        .map((rede) => (
          <motion.div
            key={rede.id}
            className="flex items-center justify-between p-3 m-2 border rounded-lg w-full"
            whileHover={{ scale: 1.02 }}
          >
            <div>
              <p className="font-medium">{rede.tipo}</p>
              <a
                href={rede.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary underline"
              >
                {rede.url.substring(0,50)}...
              </a>
            </div>

            <div className="flex gap-2">
              <Button size="icon" variant="outline" onClick={() => openEditModal(rede)}>
                <Pencil className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="destructive" onClick={() => handleDelete(rede.id)}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        ))}

      <RedeSocialModal
        key={1}
        open={openModal}
        onClose={() => {
          setOpenModal(false)
          setSelectedRede(null)
        }}
        initialData={selectedRede}
        profileId={profileId}
      />
    </div>
  )
}
