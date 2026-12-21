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
            <DialogContent className="border-primary/35 bg-card sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle className="mb-2 border-b pb-3">
                        {step === 1 ? <p className="flex flex-wrap items-center gap-2 sm:gap-4"><ArrowDownUpIcon className="shrink-0" /> {`Tipo de Movimento`.toUpperCase()}</p>
                            : step === 2 ? <p className="flex flex-wrap items-center gap-2 sm:gap-4"><FileText className="shrink-0" /> {`Motivo`.toUpperCase()}</p>
                                : step === 3 ? <p className="flex flex-wrap items-center gap-2 sm:gap-4"><DollarSign className="shrink-0" /> {`Finalizar Transação`.toUpperCase()}</p>
                                    : (step >= 7 && step <= 8) ? <p className="flex flex-wrap items-center gap-2 sm:gap-4"><DollarSign className="shrink-0" />
                                        {`${typeModal === 'COMPLETE_ORDER' ? 'Como foi pago?' : 'Confirmação Pagamento'}`.toUpperCase()}</p>
                                        : (step >= 4 && step < 7) ? <p className="flex flex-wrap items-center gap-2 sm:gap-4"><Wallet2 className="shrink-0" /> {`Registro de Conta`.toUpperCase()}</p>
                                            : (step === 9) ? <p className="flex flex-wrap items-center gap-2 sm:gap-4"><Wallet2 className="shrink-0" /> {`Quem Envia ?`.toUpperCase()}</p>
                                                : (step === 10) ? <p className="flex flex-wrap items-center gap-2 sm:gap-4"><Wallet2 className="shrink-0" /> {`Quem está a Receber ?`.toUpperCase()}</p>
                                                    : ''}

                    </DialogTitle>
                </DialogHeader>

                <div className="relative min-w-0">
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