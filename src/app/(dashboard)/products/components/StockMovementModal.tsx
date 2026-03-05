"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { useStockMovement } from "@/store/stock/useStockModal"
// import { useStockMovement } from "./hooks/useStockMovement"
// import StepProductHelp from "./steps/StepProductHelp"
// import StepMovementType from "./steps/StepMovementType"
// import StepProduct from "./steps/StepProduct"
// import StepDetails from "./steps/StepDetails"
// import StepConfirm from "./steps/StepConfirm"
import { motion, AnimatePresence } from "framer-motion"
import StepProductHelp from "./StepProductHelp"
import StepMovementType from "./StepMovementType"
import StepProduct from "./StepProduct"

export default function StockMovementModal() {
    const { step, typeModal, open, closeModal } = useStockMovement()

    return (
        <Dialog open={open} onOpenChange={() => { closeModal() }}>
            <DialogContent className={` overflow-auto max-h-[95%] ${(step == 1 || step === 3) ? 'min-w-[65%] ' : ''}`}>
                <DialogHeader >
                    <DialogTitle className="border-b p-6">
                        {step === 1 ? 'Cálculo de Viabilidade do Produto'
                            : step === 2 ? 'Escolha o Tipo de Movimento'
                                : step === 3 ? 'Detalhes do Produto' : ''}
                    </DialogTitle>
                </DialogHeader>

                <div className="relative">
                    <AnimatePresence mode="wait">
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
                            {/* <StepDetails /> */}step 3
                        </motion.div>}
                        {step === 5 && <motion.div key={4} initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }}>
                            {/* <StepConfirm /> */}step 4
                        </motion.div>}
                    </AnimatePresence>
                </div>
            </DialogContent>
        </Dialog>
    )
}