'use client'

import { Button } from "@/components/ui/button"
import { AnimatePresence, motion } from "framer-motion"
import { LucideIcon, LucideProps, X } from "lucide-react"
import { Dispatch, SetStateAction } from "react"

interface ModalBluerProps {
  corpo: React.ReactNode
  title: string
  Icon: LucideIcon
  onChange: Dispatch<SetStateAction<boolean>>
  open: boolean
  iconProps?: LucideProps
  position?: "start" | "end" | "center"
  size?: "small" | "medium" | "large"
}

export const ModalBluer: React.FC<ModalBluerProps> = ({ corpo, Icon, title, onChange, open, iconProps, position, size }) => {

  return (
    <>
      {/* Painel lateral animado */}
      <AnimatePresence>
        {open && (
          <>
            {/* Fundo escurecido com blur */}
            <motion.div
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
              onClick={() => onChange(p => !p)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Painel */}
            <motion.div
              className={`fixed top-0 ${position == 'end' ? 'right-0' : position == 'start' ? "left-0" : 'sm:left-[35%]'} h-full w-full ${size == 'medium' ? 'sm:w-xl' : size == 'large' ? 'sm:w-3xl' : 'sm:w-[420px]'} bg-background shadow-2xl z-50 border-l border-zinc-200 dark:border-zinc-700 flex flex-col`}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 20, stiffness: 250 }}
            >
              <div className="flex items-center justify-between p-5 border-b border-zinc-200 dark:border-zinc-700">
                <h3 className="text-lg font-semibold text-primary flex items-center gap-2">
                  <Icon {...iconProps} className="w-5 h-5" /> {title}
                </h3>
                <Button variant="ghost" size="icon" onClick={() => onChange(p => !p)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {corpo}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}