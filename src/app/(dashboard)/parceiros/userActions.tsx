'use client'

import { useEffect, useMemo, useState, type ComponentProps } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import type { LucideIcon } from 'lucide-react'
import {
    Check,
    Copy,
    Eye,
    EyeOff,
    KeyRound,
    Loader2,
    LockKeyhole,
    Mail,
    MapPin,
    Phone,
    Save,
    UserPen,
    UserRound,
    UserRoundPlus,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { cn, copyObjectPretty, formatDate } from '@/lib/utils'
import {
    passwordSchema,
    type passwordType,
    userRegisterSchema,
    type USerRegisterType,
} from '@/lib/validations/user'
import { CriptPassword } from '@/lib/criptPass'
import { useStore } from '@/store/useStore'
import { useUsers, useUserStore } from '@/store'
import { roleMeta } from './components/team/team-meta'

/* ---------- opções ---------- */

const ROLE_DESCRIPTIONS: Record<string, string> = {
    DELIVERY: 'Faz entregas',
    STORE_STAFF: 'Apoia a operação',
    STORE_SALES: 'Gere vendas',
    STORE_STOCK: 'Controla o stock',
    CUSTOMER: 'Compra na loja',
    STORE_OWNER: 'Gere a loja',
    ADMIN: 'Administra a plataforma',
}

const DEFAULT_ROLES = [
    'DELIVERY',
    'STORE_STAFF',
    'STORE_SALES',
    'STORE_STOCK',
    'CUSTOMER',
] as const

const EMPTY_FORM: USerRegisterType = {
    name: '',
    email: '',
    telefone: '',
    address: '',
    role: 'DELIVERY',
}

interface RoleOption {
    value: USerRegisterType['role']
    label: string
    description: string
    icon: LucideIcon
    avatar: string
}

/* ---------- campos visuais ---------- */

interface FieldInputProps extends ComponentProps<typeof Input> {
    icon: LucideIcon
}

function FieldInput({ icon: Icon, className, ...props }: FieldInputProps) {
    return (
        <div className="flex h-10 items-center gap-2 rounded-xl border bg-background px-3 shadow-xs transition-colors focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/10">
            <Icon className="size-4 shrink-0 text-muted-foreground" />
            <Input
                {...props}
                className={cn(
                    'h-full border-0 bg-transparent px-0 py-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0',
                    className
                )}
            />
        </div>
    )
}

function PasswordInput({ className, ...props }: ComponentProps<typeof Input>) {
    const [visible, setVisible] = useState(false)

    return (
        <div className="flex h-10 items-center gap-2 rounded-xl border bg-background px-3 shadow-xs transition-colors focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/10">
            <LockKeyhole className="size-4 shrink-0 text-muted-foreground" />
            <Input
                {...props}
                type={visible ? 'text' : 'password'}
                className={cn(
                    'h-full border-0 bg-transparent px-0 py-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0',
                    className
                )}
            />
            <button
                type="button"
                onClick={() => setVisible((value) => !value)}
                aria-label={
                    visible ? 'Ocultar palavra-passe' : 'Mostrar palavra-passe'
                }
                className="flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
                {visible ? (
                    <EyeOff className="size-4" />
                ) : (
                    <Eye className="size-4" />
                )}
            </button>
        </div>
    )
}

/* ---------- modal ---------- */

export const UserActions: React.FC = () => {
    const { currentStore } = useStore()
    const { currentUser } = useUserStore()
    const {
        openModal,
        mode,
        saving,
        modalUser,
        CloseModal,
        createUser,
        updateUser,
    } = useUsers()

    const [copy, setCopy] = useState(false)

    const form = useForm<USerRegisterType>({
        resolver: zodResolver(userRegisterSchema),
        defaultValues: EMPTY_FORM,
    })

    const formPassword = useForm<passwordType>({
        resolver: zodResolver(passwordSchema),
        defaultValues: {
            password: '',
            confirmePassword: '',
        },
    })

    /* Preenche o formulário ao abrir; inclui a função actual mesmo que não
       faça parte das opções normais de criação (ex.: ADMIN, STORE_OWNER). */
    useEffect(() => {
        if (!openModal) return

        if ((mode === 'Edit' || mode === 'view') && modalUser) {
            form.reset({
                name: modalUser.name ?? '',
                email: modalUser.email ?? '',
                telefone: modalUser.telefone ?? '',
                address: modalUser.address ?? '',
                role: modalUser.role,
            })
        } else {
            form.reset(EMPTY_FORM)
        }

        formPassword.reset({ password: '', confirmePassword: '' })
    }, [mode, openModal, modalUser, form, formPassword])

    const roleOptions = useMemo<RoleOption[]>(() => {
        const roles: string[] = [...DEFAULT_ROLES]
        if (modalUser?.role && !roles.includes(modalUser.role)) {
            roles.push(modalUser.role)
        }

        return roles.map((role) => {
            const meta = roleMeta(role)
            return {
                value: role as USerRegisterType['role'],
                label: meta.label,
                description: ROLE_DESCRIPTIONS[role] ?? 'Acesso à loja',
                icon: meta.icon,
                avatar: meta.avatar,
            }
        })
    }, [modalUser?.role])

    const modalMeta =
        mode === 'create'
            ? {
                  title: 'Novo membro',
                  description:
                      'Adicione uma pessoa à equipa e defina a sua função.',
                  icon: UserRoundPlus,
              }
            : mode === 'Edit'
              ? {
                    title: 'Editar membro',
                    description:
                        'Actualize os dados de contacto e a função na equipa.',
                    icon: UserPen,
                }
              : mode === 'view'
                ? {
                      title: 'Detalhes do membro',
                      description: 'Informações do perfil selecionado.',
                      icon: Eye,
                  }
                : {
                      title: 'Definir palavra-passe',
                      description: modalUser?.name
                          ? `Crie uma nova palavra-passe para ${modalUser.name}.`
                          : 'Crie uma nova palavra-passe para este membro.',
                      icon: KeyRound,
                  }

    const ModalIcon = modalMeta.icon

    const handleSave = async (data: USerRegisterType) => {
        const storeId = currentStore?.id
        if (!storeId) {
            toast.warning('Loja não identificada. Tente novamente.')
            return
        }

        // Normaliza os campos: email vazio não é enviado (no servidor é gerado
        // automaticamente um email temporário na criação; na edição mantém-se).
        const payload = {
            name: data.name.trim(),
            email: data.email?.trim() ? data.email.trim().toLowerCase() : undefined,
            telefone: data.telefone?.trim() ?? '',
            address: data.address?.trim() ?? '',
            role: data.role,
        }

        if (mode === 'create') {
            const id = await createUser(storeId, payload)
            if (id) {
                form.reset(EMPTY_FORM)
                CloseModal()
            }
            return
        }

        if (mode === 'Edit' && modalUser?.id) {
            const id = await updateUser(modalUser.id, { ...payload })
            if (id) {
                form.reset(EMPTY_FORM)
                CloseModal()
            }
        }
    }

    const handleSavePassword = async (data: passwordType) => {
        if (
            currentUser?.role !== 'ADMIN' &&
            currentUser?.role !== 'STORE_OWNER'
        ) {
            return toast.warning('Sem permissão para alterar palavras-passe.')
        }

        if (data.password !== data.confirmePassword) {
            return toast.error('As palavras-passe não coincidem.')
        }

        if (mode !== 'password' || !modalUser?.id) return

        const id = await updateUser(modalUser.id, {
            password: CriptPassword(data.password),
        })

        if (id) {
            formPassword.reset({ password: '', confirmePassword: '' })
            CloseModal()
        }
    }

    const handleCancel = () => {
        form.reset(EMPTY_FORM)
        formPassword.reset({ password: '', confirmePassword: '' })
        setCopy(false)
        CloseModal()
    }

    return (
        <Dialog
            open={openModal}
            onOpenChange={(open) => {
                if (!open) handleCancel()
            }}
            modal
        >
            <DialogContent className="gap-0 overflow-y-auto p-0 sm:max-w-2xl">
                <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                    <DialogHeader className="flex-row items-center gap-3 border-b bg-gradient-to-b from-muted/40 to-transparent px-4 py-4 pr-12 text-left sm:px-6 sm:py-5 sm:pr-14">
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
                            <ModalIcon className="size-5" />
                        </span>
                        <div className="min-w-0">
                            <DialogTitle className="text-base leading-tight">
                                {modalMeta.title}
                            </DialogTitle>
                            <DialogDescription className="mt-1 text-xs leading-relaxed">
                                {modalMeta.description}
                            </DialogDescription>
                        </div>
                    </DialogHeader>

                    {mode !== 'password' ? (
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(handleSave)}>
                                <div className="space-y-5 px-4 py-4 sm:px-6 sm:py-5">
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <FormField
                                            name="name"
                                            control={form.control}
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>
                                                        Nome completo
                                                    </FormLabel>
                                                    <FormControl>
                                                        <FieldInput
                                                            {...field}
                                                            icon={UserRound}
                                                            placeholder="Ex.: Ana Silva"
                                                            autoComplete="name"
                                                            readOnly={
                                                                mode ===
                                                                'view'
                                                            }
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        <FormField
                                            name="email"
                                            control={form.control}
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>
                                                        Email{' '}
                                                        <span className="font-normal text-muted-foreground">
                                                            (opcional)
                                                        </span>
                                                    </FormLabel>
                                                    <FormControl>
                                                        <FieldInput
                                                            {...field}
                                                            icon={Mail}
                                                            type="email"
                                                            inputMode="email"
                                                            placeholder="nome@loja.com"
                                                            autoComplete="email"
                                                            readOnly={
                                                                mode ===
                                                                'view'
                                                            }
                                                        />
                                                    </FormControl>
                                                    <FormDescription>
                                                        {mode === 'create'
                                                            ? 'Se deixar em branco, o sistema gera um email temporário automaticamente.'
                                                            : 'Deixe em branco para manter o email actual.'}
                                                    </FormDescription>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        <FormField
                                            name="telefone"
                                            control={form.control}
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>
                                                        Telefone
                                                    </FormLabel>
                                                    <FormControl>
                                                        <FieldInput
                                                            {...field}
                                                            icon={Phone}
                                                            type="tel"
                                                            placeholder="+244 900 000 000"
                                                            autoComplete="tel"
                                                            readOnly={
                                                                mode ===
                                                                'view'
                                                            }
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        <FormField
                                            name="address"
                                            control={form.control}
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>
                                                        Endereço
                                                    </FormLabel>
                                                    <FormControl>
                                                        <FieldInput
                                                            {...field}
                                                            icon={MapPin}
                                                            placeholder="Bairro, rua, número"
                                                            autoComplete="street-address"
                                                            readOnly={
                                                                mode ===
                                                                'view'
                                                            }
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>

                                    <FormField
                                        name="role"
                                        control={form.control}
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Função na equipa
                                                </FormLabel>

                                                <div className="grid gap-2 sm:grid-cols-2">
                                                    {roleOptions.map(
                                                        (option) => {
                                                            const active =
                                                                field.value ===
                                                                option.value
                                                            const Icon =
                                                                option.icon

                                                            return (
                                                                <button
                                                                    key={
                                                                        option.value
                                                                    }
                                                                    type="button"
                                                                    disabled={
                                                                        mode ===
                                                                        'view'
                                                                    }
                                                                    onClick={() =>
                                                                        field.onChange(
                                                                            option.value
                                                                        )
                                                                    }
                                                                    aria-pressed={
                                                                        active
                                                                    }
                                                                    className={cn(
                                                                        'flex items-center gap-3 rounded-xl border p-3 text-left transition-all duration-200 disabled:cursor-not-allowed',
                                                                        active
                                                                            ? 'border-primary/40 bg-primary/5 ring-1 ring-primary/20'
                                                                            : 'bg-background hover:border-primary/25 hover:bg-muted/40'
                                                                    )}
                                                                >
                                                                    <span
                                                                        className={cn(
                                                                            'flex size-9 shrink-0 items-center justify-center rounded-lg ring-1',
                                                                            option.avatar
                                                                        )}
                                                                    >
                                                                        <Icon className="size-4" />
                                                                    </span>

                                                                    <span className="min-w-0">
                                                                        <span className="block text-sm font-medium leading-tight">
                                                                            {
                                                                                option.label
                                                                            }
                                                                        </span>
                                                                        <span className="block text-[11px] text-muted-foreground">
                                                                            {
                                                                                option.description
                                                                            }
                                                                        </span>
                                                                    </span>

                                                                    {active ? (
                                                                        <Check className="ml-auto size-4 shrink-0 text-primary" />
                                                                    ) : null}
                                                                </button>
                                                            )
                                                        }
                                                    )}
                                                </div>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <DialogFooter className="border-t bg-muted/20 px-4 py-3 sm:px-6 sm:py-4">
                                    {mode === 'view' ? (
                                        <>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                onClick={handleCancel}
                                            >
                                                Fechar
                                            </Button>
                                            <Button
                                                type="button"
                                                variant="secondary"
                                                onPointerLeave={() =>
                                                    setCopy(false)
                                                }
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    e.preventDefault()
                                                    copyObjectPretty({
                                                        Nome:
                                                            modalUser?.name ||
                                                            '',
                                                        Telefone:
                                                            modalUser?.telefone ||
                                                            '',
                                                        Email:
                                                            modalUser?.email ||
                                                            '',
                                                        Endereço:
                                                            modalUser?.address ||
                                                            '',
                                                        Estado:
                                                            modalUser?.status ||
                                                            '',
                                                        Registado_em:
                                                            formatDate(
                                                                modalUser?.createdAt ||
                                                                    ''
                                                            ),
                                                        Actualizado_em:
                                                            formatDate(
                                                                modalUser?.updatedAt ||
                                                                    ''
                                                            ),
                                                    })
                                                    setCopy(true)
                                                }}
                                            >
                                                {copy ? (
                                                    <Check />
                                                ) : (
                                                    <Copy />
                                                )}
                                                {copy
                                                    ? 'Copiado'
                                                    : 'Copiar dados'}
                                            </Button>
                                        </>
                                    ) : (
                                        <>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                onClick={handleCancel}
                                                disabled={saving}
                                            >
                                                Cancelar
                                            </Button>
                                            <Button
                                                type="submit"
                                                disabled={saving}
                                            >
                                                {saving ? (
                                                    <Loader2 className="animate-spin" />
                                                ) : (
                                                    <Save />
                                                )}
                                                {mode === 'create'
                                                    ? 'Criar membro'
                                                    : 'Guardar alterações'}
                                            </Button>
                                        </>
                                    )}
                                </DialogFooter>
                            </form>
                        </Form>
                    ) : (
                        <Form {...formPassword}>
                            <form
                                onSubmit={formPassword.handleSubmit(
                                    handleSavePassword
                                )}
                            >
                                <div className="space-y-4 px-4 py-4 sm:px-6 sm:py-5">
                                    <FormField
                                        name="password"
                                        control={formPassword.control}
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Nova palavra-passe
                                                </FormLabel>
                                                <FormControl>
                                                    <PasswordInput
                                                        {...field}
                                                        placeholder="Mínimo 8 caracteres"
                                                        autoComplete="new-password"
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        name="confirmePassword"
                                        control={formPassword.control}
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Confirmar palavra-passe
                                                </FormLabel>
                                                <FormControl>
                                                    <PasswordInput
                                                        {...field}
                                                        placeholder="Repita a palavra-passe"
                                                        autoComplete="new-password"
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <div className="rounded-xl bg-muted/40 p-3">
                                        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                                            Requisitos
                                        </p>
                                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                            Pelo menos 8 caracteres, com uma
                                            maiúscula, uma minúscula, um número
                                            e um símbolo.
                                        </p>
                                    </div>
                                </div>

                                <DialogFooter className="border-t bg-muted/20 px-4 py-3 sm:px-6 sm:py-4">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={handleCancel}
                                        disabled={saving}
                                    >
                                        Cancelar
                                    </Button>
                                    <Button type="submit" disabled={saving}>
                                        {saving ? (
                                            <Loader2 className="animate-spin" />
                                        ) : (
                                            <Save />
                                        )}
                                        Guardar palavra-passe
                                    </Button>
                                </DialogFooter>
                            </form>
                        </Form>
                    )}
                </motion.div>
            </DialogContent>
        </Dialog>
    )
}
