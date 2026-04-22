'use client'

import { TextAreaWithIcon } from "@/components/lib"
import { Button } from "@/components/ui/button"
import { Form, FormDescription, FormField, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { AvaliacaoSchema } from "@/lib/validations/order"
import { useOrderStore } from "@/store"
import { useAvaliacao } from "@/store/useReview"
import { zodResolver } from "@hookform/resolvers/zod"
import { motion } from "framer-motion"
import { Loader2, NotepadText, Send } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

type AvaliacaoSchemaType = z.infer<typeof AvaliacaoSchema>
interface IFormProps {
    userId: string
    productId: string
    userName: string
    orderId: string
}

export const ComentForm: React.FC<IFormProps> = ({ userId, productId, orderId, userName }) => {
    const [nota, setNota] = useState('1')
    const { addAvaliacao, loading } = useAvaliacao()
    const { fetchOrderById } = useOrderStore()
    const { replace } = useRouter()
    const form = useForm<AvaliacaoSchemaType>({
        resolver: zodResolver(AvaliacaoSchema),
        defaultValues: {
            comentario: '',
            nota: '1'
        }
    })

    const submitForm = async (data: AvaliacaoSchemaType) => {
        const response = await addAvaliacao({
            comment: data.comentario,
            rating: Number.parseInt(data.nota),
            userId,
            productId,
            orderId,
            userName
        })

        if (response) {
            replace('/perfil')
        }

        return
    }

    const ChangeNota = async (valor: string) => {
        form.setValue('nota', valor)
        setNota(valor)
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="w-full min-h-40 shadow-md border m-4 bg-card rounded-xl p-4"
        >
            <h3 className="text-muted-foreground text-xs mb-10 py-2 text-center"> Deixa uma nota e um comentário para melhorar o atendimento </h3>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(submitForm)}>
                    <FormField
                        control={form.control}
                        name="nota"
                        render={({ field }) => (
                            <div className="mb-10">
                                <Label className="my-10">Escolha um Emoje</Label>
                                <div className="flex justify-between">
                                    <div className="cursor-pointer" onClick={() => ChangeNota('1')}> <p className={`${nota != '1' ? 'blur-xs' : ''}`}>😡</p> <p>Gato</p></div>
                                    <div className="cursor-pointer" onClick={() => ChangeNota('2')}><p className={`${nota != '2' ? 'blur-xs' : ''}`}>😥</p><p>+ / -</p></div>
                                    <div className="cursor-pointer" onClick={() => ChangeNota('3')}><p className={`${nota != '3' ? 'blur-xs' : ''}`}>😎</p><p>Fixe</p></div>
                                    <div className="cursor-pointer" onClick={() => ChangeNota('4')}><p className={`${nota != '4' ? 'blur-xs' : ''}`}>🤩</p><p>Bom</p></div>
                                    <div className="cursor-pointer" onClick={() => ChangeNota('5')}><p className={`${nota != '5' ? 'blur-xs' : ''}`}>😍</p><p>Amei</p></div>
                                </div>
                                <Input {...field} className="" type="range" step={1} min={1} max={5} defaultValue={3} />
                                <FormMessage />
                                <FormDescription>Faça a tua avaliação, de Gato🥵 a Amei😍</FormDescription>
                            </div>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="comentario"
                        render={({ field }) => (
                            <div className="my-10">
                                <Label>Comentário</Label>
                                <TextAreaWithIcon {...field} icon={NotepadText} not_edit className="" />
                                <FormMessage />
                                <FormDescription>Faça uma breve descrição sobre o atendimento</FormDescription>
                            </div>
                        )}
                    />

                    <Button type="submit" className="w-full" disabled={loading} >
                        Comentar
                        {loading ? <Loader2 className="animate-spin" /> : <Send />}
                    </Button>
                </form>
            </Form>

        </motion.div>
    )
}