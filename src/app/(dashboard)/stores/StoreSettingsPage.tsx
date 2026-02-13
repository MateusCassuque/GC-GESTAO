"use client"

import { useState, useEffect } from "react"
// import { useStore } from "@/hooks/useStore"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { toast } from "sonner"
// import { toast } from "@/components/ui/use-toast"

export default function StoreSettingsPage() {
    // const { store, updateStore } = useStore()
    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [isActive, setIsActive] = useState(false)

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
            <h1 className="text-2xl font-bold">Configurações da Loja</h1>

            {/* Nome da loja */}
            <div className="space-y-1">
                <Label>Nome da loja</Label>
                <Input value={name} onChange={e => setName(e.target.value)} />
            </div>

            {/* Descrição */}
            <div className="space-y-1">
                <Label>Descrição</Label>
                <Input value={description} onChange={e => setDescription(e.target.value)} />
            </div>

            {/* Status */}
            <div className="flex items-center space-x-3">
                <Label>Status da loja</Label>
                <Switch checked={isActive} onCheckedChange={setIsActive} />
                <span>{isActive ? "Ativa" : "Inativa"}</span>
            </div>

            {/* Dono da loja */}
            <div className="space-y-1">
                <Label>Dono da loja</Label>
                <Input
                    // value={store.owner.name} 
                    disabled />
            </div>

            {/* Futuro: comissão, moeda, etc */}
            {/* <div className="space-y-1">
        <Label>Comissão (%)</Label>
        <Input value={store.commission} onChange={...} />
      </div> */}

            <Button
            // onClick={handleSave}
            >Salvar alterações</Button>
        </div>
    )
}