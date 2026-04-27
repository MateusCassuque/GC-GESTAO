"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useStockMovement } from "@/store/stock/useStockModal"
import { motion, AnimatePresence } from "framer-motion"
import StepProductHelp from "./StepProductHelp"
import StepMovementType from "./StepMovementType"
import StepProduct from "./StepProduct"
import { ViewProduct } from "./viewProdcut"
import StepMovementLot from "./lotStep"
import StepReview from "./StepReview"
import PropertyImagesStep from "@/components/shared/propertyImagesStep"
import { PenLine } from "lucide-react"
import StepProductEdit from "./StepProductEdit"

interface props {
    onClose?: () => void
}

export default function StockMovementModal({ onClose }: props) {
    const { step, typeModal, large, open, closeModal } = useStockMovement()

    return (
        <Dialog open={open} onOpenChange={() => { onClose ? onClose() : closeModal() }}>
            <DialogContent className={` overflow-auto max-h-[95%] ${large ? 'min-w-[65%] ' : 'min-w-fit'}`}>
                <DialogHeader >
                    {typeModal === 'CREATE' ? <DialogTitle className="border-b p-6">
                        {step === 1 ? 'Cálculo de Viabilidade do Produto'
                            : step === 2 ? 'Escolha o Tipo de Movimento'
                                : step === 3 ? 'Detalhes do Produto' : ''}
                    </DialogTitle> : typeModal === 'VIEW' ? <DialogTitle className="border-b p-6">
                        Detalhes do Produto
                    </DialogTitle>
                        : typeModal === 'EDIT' ?
                            <DialogTitle className="border-b p-6 flex gap-4 items-center">Editar Produto <PenLine /></DialogTitle>
                            : null
                    }
                </DialogHeader>

                <AnimatePresence mode="wait">
                    {typeModal === 'VIEW' ? <ViewProduct /> : undefined}

                    {typeModal === 'AJUST' ? <div className="relative">
                        {step === 2 && (
                            <motion.div key={0} initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }}>
                                <StepMovementLot />
                            </motion.div>
                        )}
                        {step === 1 && <motion.div key={1} initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }}>
                            <StepMovementType />
                        </motion.div>}
                        {step === 3 && <motion.div key={2} initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }}>
                            <StepProduct />
                        </motion.div>}

                        {step === 4 && <motion.div key={2} initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }}>
                            <StepReview />
                        </motion.div>}
                    </div> : undefined}

                    {typeModal === 'IMAGE' && step === 5 ?
                        <>
                            <PropertyImagesStep />
                        </>
                        : undefined}

                    {typeModal === 'CREATE' ? <div className="relative">
                        {step === 1 && typeModal === 'CREATE' && (
                            <motion.div key={0} initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }}>
                                <StepProductHelp />
                            </motion.div>
                        )}
                        {step === 2 && <motion.div key={1} initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }}>
                            <StepMovementType />
                        </motion.div>}
                        {step === 3 && <motion.div key={2} initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }}>
                            <StepProduct />
                        </motion.div>}
                        {step === 4 && <motion.div key={3} initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }}>
                            <StepReview />
                        </motion.div>}
                        {/* {step === 5 && <motion.div key={4} initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }}>
                            <StepReview />
                        </motion.div>} */}
                    </div> : undefined}

                    {typeModal === 'EDIT' ? <div className="relative">
                        {step === 1 && (
                            <motion.div key={0} initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }}>
                                <StepProductEdit />
                            </motion.div>
                        )}
                    </div> : undefined}
                </AnimatePresence>
            </DialogContent>
        </Dialog>
    )
}