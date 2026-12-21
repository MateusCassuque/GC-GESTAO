'use client'

import type { LucideIcon } from 'lucide-react'
import {
    ArrowLeftRight,
    Calculator,
    Check,
    ImagePlus,
    Package,
    PenLine,
    SlidersHorizontal,
    Tags,
} from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import { useStockMovement } from '@/store/stock/useStockModal'
import { cn } from '@/lib/utils'
import StepProductHelp from './StepProductHelp'
import StepMovementType from './StepMovementType'
import StepProduct from './StepProduct'
import { ViewProduct } from './viewProdcut'
import StepMovementLot from './lotStep'
import StepReview from './StepReview'
import PropertyImagesStep from '@/components/shared/propertyImagesStep'
import StepProductEdit from './StepProductEdit'

interface props {
    onClose?: () => void
}

interface StepMeta {
    number: number
    label: string
    description: string
    icon: LucideIcon
}

const CREATE_STEPS: StepMeta[] = [
    {
        number: 1,
        label: 'Viabilidade',
        description: 'Custo, preço e margem',
        icon: Calculator,
    },
    {
        number: 2,
        label: 'Detalhes',
        description: 'Categoria e variantes',
        icon: Tags,
    },
    {
        number: 3,
        label: 'Revisão',
        description: 'Confirmar e guardar',
        icon: Check,
    },
]

const ADJUST_STEPS: StepMeta[] = [
    {
        number: 1,
        label: 'Movimento',
        description: 'Entrada ou saída',
        icon: ArrowLeftRight,
    },
    {
        number: 2,
        label: 'Lote',
        description: 'Escolher ou criar',
        icon: Package,
    },
    {
        number: 3,
        label: 'Quantidade',
        description: 'Unidades a ajustar',
        icon: SlidersHorizontal,
    },
    {
        number: 4,
        label: 'Revisão',
        description: 'Confirmar ajuste',
        icon: Check,
    },
]

function ModalStepper({
    steps,
    currentStep,
}: {
    steps: StepMeta[]
    currentStep: number
}) {
    return (
        <div className="border-y bg-muted/20 px-4 py-3.5 sm:px-6">
            <ol className="flex items-center gap-2">
                {steps.map((item, index) => {
                    const complete = currentStep > item.number
                    const current = currentStep === item.number
                    const StepIcon = item.icon

                    return (
                        <li
                            key={item.number}
                            className="flex min-w-0 flex-1 items-center gap-2"
                            aria-current={current ? 'step' : undefined}
                        >
                            <div className="flex min-w-0 items-center gap-2">
                                <span
                                    className={cn(
                                        'flex size-8 shrink-0 items-center justify-center rounded-xl text-xs font-semibold ring-1 transition-colors',
                                        complete &&
                                            'bg-primary text-primary-foreground ring-primary',
                                        current &&
                                            'bg-primary/10 text-primary ring-primary/30',
                                        !complete &&
                                            !current &&
                                            'bg-background text-muted-foreground ring-border'
                                    )}
                                >
                                    {complete ? (
                                        <Check className="size-4" />
                                    ) : current ? (
                                        <StepIcon className="size-4" />
                                    ) : (
                                        item.number
                                    )}
                                </span>

                                <div className="hidden min-w-0 sm:block">
                                    <p
                                        className={cn(
                                            'truncate text-xs font-semibold leading-tight',
                                            current || complete
                                                ? 'text-foreground'
                                                : 'text-muted-foreground'
                                        )}
                                    >
                                        {item.label}
                                    </p>
                                    <p className="mt-0.5 hidden truncate text-[10px] leading-tight text-muted-foreground lg:block">
                                        {item.description}
                                    </p>
                                </div>
                            </div>

                            {index < steps.length - 1 ? (
                                <span
                                    aria-hidden
                                    className={cn(
                                        'h-0.5 min-w-4 flex-1 rounded-full transition-colors',
                                        complete ? 'bg-primary' : 'bg-border'
                                    )}
                                />
                            ) : null}
                        </li>
                    )
                })}
            </ol>

            <p className="mt-2.5 text-[11px] text-muted-foreground sm:hidden">
                Passo {currentStep} de {steps.length} ·{' '}
                {steps.find(item => item.number === currentStep)?.label}
            </p>
        </div>
    )
}

function getHeaderMeta(typeModal: string) {
    if (typeModal === 'CREATE') {
        return {
            eyebrow: 'Registo de produto',
            title: 'Novo produto',
            description:
                'Defina a viabilidade, complete os detalhes e confirme antes de guardar. A entrada de stock é automática.',
            icon: Package,
        }
    }

    if (typeModal === 'AJUST') {
        return {
            eyebrow: 'Gestão de stock',
            title: 'Ajustar stock',
            description:
                'Escolha o tipo de ajuste, o lote e a quantidade. A alteração fica registada no histórico.',
            icon: SlidersHorizontal,
        }
    }

    if (typeModal === 'EDIT') {
        return {
            eyebrow: 'Catálogo',
            title: 'Editar produto',
            description: 'Actualize o nome, o preço de venda e a descrição do produto.',
            icon: PenLine,
        }
    }

    if (typeModal === 'IMAGE') {
        return {
            eyebrow: 'Catálogo',
            title: 'Imagens do produto',
            description: 'Adicione até 4 imagens por envio para apresentar o produto na loja.',
            icon: ImagePlus,
        }
    }

    return {
        eyebrow: 'Catálogo',
        title: 'Detalhes do produto',
        description: 'Informações resumidas do produto selecionado.',
        icon: Package,
    }
}

const stepTransition = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
    transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const },
}

export default function StockMovementModal({ onClose }: props) {
    const { step, typeModal, open, closeModal, product } = useStockMovement()
    const header = getHeaderMeta(typeModal)
    const HeaderIcon = header.icon

    const steps =
        typeModal === 'CREATE'
            ? CREATE_STEPS
            : typeModal === 'AJUST'
              ? ADJUST_STEPS
              : []

    const isCreate = typeModal === 'CREATE'

    return (
        <Dialog
            open={open}
            onOpenChange={nextOpen => {
                if (nextOpen) return
                if (onClose) {
                    onClose()
                } else {
                    closeModal()
                }
            }}
        >
            <DialogContent
                className={cn(
                    'flex flex-col gap-0 overflow-hidden p-0',
                    isCreate &&
                        'sm:max-w-4xl h-[92dvh] sm:h-[min(88vh,840px)]',
                    typeModal === 'AJUST' && 'sm:max-w-2xl',
                    typeModal === 'EDIT' && 'sm:max-w-xl',
                    typeModal === 'IMAGE' && 'sm:max-w-3xl max-h-[90dvh]',
                    typeModal === 'VIEW' && 'sm:max-w-3xl max-h-[90dvh]'
                )}
            >
                <DialogHeader className="relative shrink-0 space-y-0 border-b bg-gradient-to-br from-primary/8 via-background to-background px-4 pb-4 pt-4 text-left sm:px-6 sm:pb-5 sm:pt-6">
                    <div className="flex min-w-0 items-start gap-3 pr-8 sm:gap-3.5">
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15">
                            <HeaderIcon className="size-5" />
                        </span>

                        <div className="min-w-0">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                                {header.eyebrow}
                            </p>
                            <div className="mt-1 flex flex-wrap items-center gap-2">
                                <DialogTitle className="text-xl font-semibold leading-tight tracking-[-0.02em] sm:text-2xl">
                                    {header.title}
                                </DialogTitle>
                                {isCreate ? (
                                    <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary ring-1 ring-inset ring-primary/15">
                                        Passo {step} de {steps.length}
                                    </span>
                                ) : null}
                                {typeModal === 'AJUST' ? (
                                    <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary ring-1 ring-inset ring-primary/15">
                                        Passo {step} de {steps.length}
                                    </span>
                                ) : null}
                            </div>
                            <DialogDescription className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                                {header.description}
                                {(typeModal === 'AJUST' || typeModal === 'EDIT' || typeModal === 'IMAGE') &&
                                product?.name ? (
                                    <span className="mt-0.5 block font-medium text-foreground">
                                        {product.name}
                                    </span>
                                ) : null}
                            </DialogDescription>
                        </div>
                    </div>
                </DialogHeader>

                {steps.length > 0 ? <ModalStepper steps={steps} currentStep={step} /> : null}

                <div className="min-h-0 flex-1 overflow-y-auto">
                    <AnimatePresence mode="wait" initial={false}>
                        {typeModal === 'VIEW' ? (
                            <motion.div
                                key="view"
                                {...stepTransition}
                                className="px-4 py-4 sm:px-6 sm:py-5"
                            >
                                <ViewProduct />
                            </motion.div>
                        ) : null}

                        {typeModal === 'AJUST' ? (
                            <motion.div
                                key={`adjust-${step}`}
                                {...stepTransition}
                                className="flex min-h-full flex-col"
                            >
                                {step === 1 ? <StepMovementType /> : null}
                                {step === 2 ? <StepMovementLot /> : null}
                                {step === 3 ? <StepProduct /> : null}
                                {step === 4 ? <StepReview /> : null}
                            </motion.div>
                        ) : null}

                        {typeModal === 'IMAGE' ? (
                            <motion.div
                                key="images"
                                {...stepTransition}
                                className="px-4 py-4 sm:px-6 sm:py-5"
                            >
                                <PropertyImagesStep />
                            </motion.div>
                        ) : null}

                        {typeModal === 'CREATE' ? (
                            <motion.div
                                key={`create-${step}`}
                                {...stepTransition}
                                className="flex min-h-full flex-col"
                            >
                                {step === 1 ? <StepProductHelp /> : null}
                                {step === 2 ? <StepProduct /> : null}
                                {step === 3 ? <StepReview /> : null}
                            </motion.div>
                        ) : null}

                        {typeModal === 'EDIT' ? (
                            <motion.div
                                key="edit"
                                {...stepTransition}
                                className="flex min-h-full flex-col"
                            >
                                <StepProductEdit />
                            </motion.div>
                        ) : null}
                    </AnimatePresence>
                </div>
            </DialogContent>
        </Dialog>
    )
}
