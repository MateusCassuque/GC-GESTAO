'use client'
import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter
} from '@/components/ui/dialog'
import { motion } from 'framer-motion'
import { useState } from 'react'
import StoreSettingsPage from './StoreSettingsPage'
import { useStore } from '@/store/store'



export const ModalStore = () => {
    const [open, setOpen] = useState(false)
    const {currentStore}=useStore()

    return (
        <>
            <Button onClick={() => setOpen(true)} size="sm">
                🏪 Definições da Loja
            </Button>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.25 }}
                        className="bg-white dark:bg-slate-800 rounded-md shadow-lg w-full mx-auto"
                    >
                        <StoreSettingsPage store={currentStore} />
                        {/* <DialogHeader className='w-full'>
                            <DialogTitle>{ 'Criar Usuário'}</DialogTitle>
                        </DialogHeader> */}
                    </motion.div>
                </DialogContent>
            </Dialog>
        </>
    )
}