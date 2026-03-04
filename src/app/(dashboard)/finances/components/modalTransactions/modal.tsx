"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { motion, AnimatePresence } from "framer-motion"
import { useTransactionsModal } from "./useModal"
import StepType from "./typeStep"
import { ArrowDownUpIcon, DollarSign, FileText } from "lucide-react"
import StepCategory from "./despesasStep"
import StepFinaly from "./finalyStep"

export default function TransactionsModal() {
    const { step, type: typeModal, open, closeModal } = useTransactionsModal()

    return (
        <Dialog open={open} onOpenChange={() => { closeModal() }}>
            <DialogContent className={` overflow-auto max-h-[95%] ${(step === 5) ? 'min-w-[65%] ' : ''}`}>
                <DialogHeader >
                    <DialogTitle className="border-b p-6">
                        {step === 1 ? <p className="flex gap-4 items-center"><ArrowDownUpIcon /> {`Tipo de Movimento`.toUpperCase()}</p>
                            : step === 2 ? <p className="flex gap-4 items-center"><FileText /> {`Motivo`.toUpperCase()}</p>
                                : step === 3 ? <p className="flex gap-4 items-center"><DollarSign /> {`Tipo de Transação`.toUpperCase()}</p> : ''}
                    </DialogTitle>
                </DialogHeader>

                <div className="relative">
                    <AnimatePresence mode="wait">
                        {step === 1 && typeModal === 'CREATE' && (
                            <motion.div key={0} initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }}>
                                <StepType />
                            </motion.div>
                        )}

                        {step === 2 && <motion.div key={1} initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }}>
                            <StepCategory />
                        </motion.div>}

                        {step === 3 && <motion.div key={1} initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }}>
                            <StepFinaly />
                        </motion.div>}
                    </AnimatePresence>
                </div>
            </DialogContent>
        </Dialog>
    )
}