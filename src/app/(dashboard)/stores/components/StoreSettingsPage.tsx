"use client"

import { useState, useEffect } from "react"
// import { useStore } from "@/hooks/useStore"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { toast } from "sonner"
import { Form, FormDescription, FormField, FormItem, FormMessage } from "@/components/ui/form"
import { InputWithIcon, SelectWithIcon, TextAreaWithIcon } from "@/components/lib"
import { useForm } from "react-hook-form"
import { storeRegisterSchema, storeRegisterType } from "@/lib/validations"
import { zodResolver } from "@hookform/resolvers/zod"
import { FileText, Loader2, Store } from "lucide-react"
import { useStore } from "@/store/store"
import { useUserStore } from "@/store"
import { useRouter } from "next/navigation"
import { IStore } from "@/types"


interface IStoreProps {
    store?: IStore
}

export default function StoreSettingsPage({ store }: IStoreProps) {
    const { loading, createStore, updateStore } = useStore()
    const { currentUser, authenticateUser } = useUserStore()
    const [edit, setEdit] = useState(false)
    const rota = useRouter()

    const form = useForm<storeRegisterType>({
        resolver: zodResolver(storeRegisterSchema),
        defaultValues: {
            name: store?.name || '',
            description: store?.description || '',
        }
    })

    useEffect(() => {
        if (store?.id) setEdit(true)
    }, [store?.id])

    const onSave = async () => {
        const { name, description } = form.getValues()
        if (store?.id) updateStore(store.id, { name, description })
    }

    const onSubmit = async (data: storeRegisterType) => {
        const response = await createStore({
            ownerId: currentUser?.id || '',
            ...data
        })

        if (response) {
            rota.replace('/')
            authenticateUser()
        }
    }

    // useEffect(() => {
    //     if (store) {
    //         setName(store.name)
    //         setDescription(store.description)
    //         setIsActive(store.status === "active")
    //     }
    // }, [store])

    // const handleSave = async () => {
    //     try {
    //         await updateStore({
    //             ...store,
    //             name,
    //             description,
    //             status: isActive ? "active" : "inactive",
    //         })
    //         toast.success({
    //             title: "Configurações salvas",
    //             description: "As alterações da loja foram atualizadas com sucesso.",
    //         })
    //     } catch (err) {
    //         console.error(err)
    //         toast({
    //             title: "Erro ao salvar",
    //             description: "Ocorreu um erro ao atualizar as configurações.",
    //         })
    //     }
    // }

    // if (!store) return <p>Carregando configurações...</p>

    return (
        <div className="max-w-3xl mx-auto p-6 space-y-6">
            <h1 className="sm:text-2xl text-xl font-bold">Configurações da Loja</h1>
            <Form {...form}>
                <div className="space-y-4 text-center mb-10">
                    <p className="text-muted-foreground text-xs md:text-sm">{store?.id ? 'Configura' : 'Registra'} facilmente a tua Loja.</p>
                </div>

                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-w-md mx-auto">
                    {/* Nome da loja */}
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                                {/* <FormLabel>Nome completo</FormLabel> */}
                                <InputWithIcon not_edit icon={Store} placeholder="Nome da loja" {...field} disabled={edit} />
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* Descrição */}
                    <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                            <FormItem>
                                {/* <FormLabel>Email</FormLabel> */}
                                <TextAreaWithIcon not_edit icon={FileText} placeholder="Descrição" {...field} disabled={edit} />
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    {/* Status */}
                    {/* <div className="flex items-center space-x-3">
                        <Label>Status da loja</Label>
                        <Switch checked={store?.isActive} />
                        <span>{store?.isActive ? "Ativa" : "Inativa"}</span>
                    </div> */}

                    {/* Dono da loja */}
                    {/* Futuro: comissão, moeda, etc */}
                    {/* <div className="space-y-1">
                            <Label>Comissão (%)</Label>
                            <Input value={store.commission} onChange={...} />
                        </div> */
                    }
                    {edit ?
                        <>
                            <Button onClick={(e) => {
                                e.preventDefault()
                                setEdit(false)
                            }} className="w-full" disabled={loading} >Personalizar {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : '📝'} </Button>

                        </> : store?.id ? <div className="flex not-sm:justify-between justify-end items-center gap-4">
                            <Button
                                onClick={(e) => {
                                    e.preventDefault()
                                    setEdit(true)
                                }}
                                className=""
                                variant={'secondary'}
                                size={'sm'}
                                disabled={loading} >Cancelar ❌ </Button>

                            <Button
                                onClick={async(e) => {
                                    e.preventDefault()
                                   await onSave()
                                   setEdit(true)
                                }}
                                className=""
                                variant={'default'}
                                size={'sm'}
                                disabled={loading} >Salvar {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : '✔'} </Button>
                        </div> : <>
                            <Button type="submit" className="w-full" disabled={loading} >Começar Grátis {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : '🚀'} </Button>
                        </>
                    }
                </form>
            </Form>



        </div>
    )
}