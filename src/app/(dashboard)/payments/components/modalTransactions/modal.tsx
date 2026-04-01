"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ArrowDownUpIcon, DollarSign, FileText, Wallet2 } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useTransactionsModal } from "./useModal"

import StepType from "./typeStep"
import StepFinaly from "./finalyStep"
import StepCategory from "./despesasStep"
import AutorizarStep from "./autorizarStep"
import NewAccountTypeStep from "./newAccountTypeStep"
import NewAccountNameStep from "./newAccountNameStep"
import NewAccountNumberStep from "./newAccountNumberStep"
import AutorizarStepAccount from "./autorizarStepAccount"

export default function TransactionsModal() {
    const { step, type: typeModal, open, closeModal } = useTransactionsModal()

    return (
        <Dialog open={open} onOpenChange={() => { closeModal() }}>
            <DialogContent className={`border-primary/35 bg-card overflow-auto max-h-[95%] ${(step === 4) ? '' : ''}`}>
                <DialogHeader >
                    <DialogTitle className="border-b p-6">
                        {step === 1 ? <p className="flex gap-4 items-center"><ArrowDownUpIcon /> {`Tipo de Movimento`.toUpperCase()}</p>
                            : step === 2 ? <p className="flex gap-4 items-center"><FileText /> {`Motivo`.toUpperCase()}</p>
                                : step === 3 ? <p className="flex gap-4 items-center"><DollarSign /> {`Finalizar Transação`.toUpperCase()}</p>
                                    : (step >= 7 && step <= 8) ? <p className="flex gap-4 items-center"><DollarSign />
                                        {`${typeModal === 'COMPLETE_ORDER' ? 'Como foi pago?' : 'Confirmação Pagamento'}`.toUpperCase()}</p>
                                        : (step >= 4 && step < 7) ? <p className="flex gap-4 items-center"><Wallet2 /> {`Registro de Conta`.toUpperCase()}</p>
                                            : (step === 9) ? <p className="flex gap-4 items-center"><Wallet2 /> {`Quem Envia ?`.toUpperCase()}</p>
                                                : (step === 10) ? <p className="flex gap-4 items-center"><Wallet2 /> {`Quem está a Receber ?`.toUpperCase()}</p>
                                                    : ''}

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

                        {step === 3 && <motion.div key={2} initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }}>
                            <StepFinaly />
                        </motion.div>}

                        {step === 4 && <motion.div key={3} initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }}>
                            <NewAccountTypeStep />
                        </motion.div>}

                        {step === 5 && <motion.div key={4} initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }}>
                            <NewAccountNameStep />
                        </motion.div>}

                        {step === 6 && <motion.div key={5} initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }}>
                            <NewAccountNumberStep />
                        </motion.div>}

                        {step === 7 && <motion.div key={6} initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }}>
                            <AutorizarStep />
                        </motion.div>}

                        {step === 8 && <motion.div key={7} initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }}>
                            <AutorizarStepAccount />
                        </motion.div>}

                        {typeModal === 'TRANSFER' && (
                            <>
                                {step === 9 && <motion.div key={7} initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }}>
                                    <AutorizarStepAccount />
                                </motion.div>}

                                {step === 11 && <motion.div key={7} initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }}>
                                    <AutorizarStepAccount />
                                </motion.div>}

                                {step === 10 && <motion.div key={7} initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }}>
                                    <StepFinaly />
                                </motion.div>}
                            </>
                        )}

                    </AnimatePresence>
                </div>
            </DialogContent>
        </Dialog>
    )
}