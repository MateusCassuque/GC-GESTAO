"use client"

import { Form, FormDescription, FormField, FormItem, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { formatCurrency } from "@/lib/utils"
import { useStockMovement } from "@/store/stock/useStockModal"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import z from "zod"
import { ModalFooter } from "../../orders/components/OrderModal/components/ModalFooter"

const schema = z.object({
    name: z.string().min(2, 'obrigatório'),
    custoUnit: z.string().min(1, 'Obrigatório'),
    preco: z.string().min(1, 'Obrigatório'),
    quantidade: z.string().min(1, 'Obrigatório'),
    imposto: z.string().optional(),
    marketin: z.string().optional(),
    frete: z.string().optional(),
    outrosCustos: z.string().optional(),
})

type SchemaType = z.infer<typeof schema>

export default function StepProductHelp() {
    const { newProductData, setNewProductData, setStep, step, typeModal, closeModal, product } = useStockMovement()
    const [UnitCost, setUnitCost] = useState(0)
    const [totalCost, setTotalCost] = useState(0)
    const [unitLucro, setUnitLucro] = useState(0)
    const [totlaLucro, setTotlaLucro] = useState(0)
    const [margin, setMargin] = useState(0)

    const form = useForm<SchemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            name: newProductData?.name || product?.name || '',
            preco: newProductData?.price?.toFixed() || product?.price.toFixed(),
            custoUnit: newProductData?.cost?.toFixed(),
            quantidade: newProductData?.stock?.toFixed(),
        }
    })

    const cost = form.watch('custoUnit')
    const price = form.watch('preco')
    const taxes = form.watch('imposto')
    const freight = form.watch('frete')
    const marketing = form.watch('marketin')
    const stock = form.watch('quantidade')
    const extras = form.watch('outrosCustos')

    // Calcula margem sempre que algum valor muda
    useEffect(() => {
        const c = Number.parseFloat(cost || '0')
        const t = Number.parseFloat(taxes || '0')
        const f = Number.parseFloat(freight || '0')
        const m = Number.parseFloat(marketing || '0')
        const p = Number.parseFloat(price || '0')
        const e = Number.parseFloat(extras || '0')
        const qt = Number.parseFloat(stock || '1')

        const fret = qt ? f / qt : 0
        const imposto = qt ? t / qt : 0
        const marketin = qt ? m / qt : 0
        const extra = qt ? e / qt : 0

        const unitCost = (c + fret + imposto + marketin + extra)
        const totalCost = (unitCost * (qt || 1))

        const margin = p > 0 ? (((p - unitCost) / p) * 100).toFixed(2) : '0'

        const lucro = p - unitCost
        const lucroT = (p * qt) - totalCost

        setMargin(parseFloat(margin))
        setUnitCost(unitCost)
        setTotalCost(totalCost)
        setUnitLucro(lucro)
        setTotlaLucro(lucroT)
    }, [cost, price, taxes, freight, marketing, stock, extras])

    const handleSubmit = form.handleSubmit((data: SchemaType) => {
        setNewProductData({
            name: data.name,
            cost: UnitCost,
            price: parseInt(data.preco),
            stock: parseInt(data.quantidade),
        })
        typeModal != 'CREATE' ? setStep(step + 1) : setStep(2)
    })

    return (
        <div className="">

            <Form {...form}> <form onSubmit={handleSubmit}>
                <div className="gap-4 grid sm:grid-cols-2 my-3">
                    <div className="space-y-6">
                        <FormField
                            name="name"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                    <Label>Nome do Produto <span className="text-red-500">*</span> </Label>
                                    <Input
                                        {...field}
                                        type="text"
                                        placeholder="Nome do Produto"
                                        className="w-full"
                                    />
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            name="custoUnit"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                    <Label>Custo de Aquisição / Produção <span className="text-red-500">*</span></Label>
                                    <Input
                                        {...field}
                                        type="number"
                                        placeholder="Custo Unitário"
                                        className="w-full"
                                    />
                                    <FormMessage />
                                    {/* <FormDescription className="text-red-500">*</FormDescription> */}
                                </FormItem>
                            )}
                        />

                        <FormField
                            name="quantidade"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                    <Label>Quantidade Ínicial <span className="text-red-500">*</span></Label>
                                    <Input
                                        {...field}
                                        type="number"
                                        placeholder="Quantidade Inicial"
                                        className="w-full"
                                    />
                                    <FormMessage />
                                    {/* <FormDescription className="text-red-500">*</FormDescription> */}
                                </FormItem>
                            )}
                        />

                        <FormField
                            name="preco"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                    <Label>Preço de Venda <span className="text-red-500">*</span></Label>
                                    <Input
                                        {...field}
                                        type="number"
                                        placeholder="Preço a praticar"
                                        className="w-full"
                                    />
                                    <FormMessage />
                                    {/* <FormDescription className="text-red-500">*</FormDescription> */}
                                </FormItem>
                            )}
                        />

                        <FormField
                            name="imposto"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                    <Label>Impostos</Label>

                                    <Input
                                        {...field}
                                        type="number"
                                        placeholder="Impostos"
                                        className="w-full"
                                    />
                                    <FormMessage />
                                    <FormDescription>Despazas com impostos por unidade</FormDescription>
                                </FormItem>
                            )}
                        />

                        <FormField
                            name="frete"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                    <Label>Frete</Label>
                                    <Input
                                        {...field}
                                        type="number"
                                        placeholder="Frete por unidade"
                                        className="w-full"
                                    />
                                    <FormMessage />
                                    {/* <FormDescription>Custo do Frete</FormDescription> */}
                                </FormItem>
                            )}
                        />

                        <FormField
                            name="marketin"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                    <Label>Marketing</Label>
                                    <Input
                                        {...field}
                                        type="number"
                                        placeholder="Marketing / Publicidade"
                                        className="w-full"
                                    />
                                    <FormMessage />
                                    <FormDescription>Despezas de Marketing por unidade</FormDescription>
                                </FormItem>
                            )}
                        />

                        <FormField
                            name="outrosCustos"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                    <Input
                                        {...field}
                                        type="number"
                                        placeholder="Outros Custos"
                                        className="w-full"
                                    />
                                    <FormMessage />
                                    <FormDescription>Custos adicionais</FormDescription>
                                </FormItem>
                            )}
                        />
                    </div>

                    <div className="sm:p-4 border rounded-lg bg-gray-50 dark:bg-gray-800 space-y-2 mb-10">
                        <h3 className="text-2xl text-center font-medium" >{'Resumo'.toUpperCase()}</h3>
                        <p className="border-b p-2 flex justify-between">Margem estimada: <span className={margin >= 10 ? "font-normal text-green-600" : "text-red-600"}>
                            {margin}%
                        </span></p>

                        <p className="border-b p-2 flex justify-between">Custo Unitário: <span className={"font-normal"}>
                            {formatCurrency(UnitCost)}
                        </span></p>

                        <p className="border-b p-2 flex justify-between">Custo Total: <span className={"text-red-600"}>
                            {formatCurrency(totalCost)}
                        </span></p>
                        <p className="border-b p-2 flex justify-between"><span className="">Lucro unitário</span> <span className={margin >= 10 ? "font-normal text-green-600" : "text-red-600"}>{formatCurrency(unitLucro)}</span></p>


                        {price ? <p className={`mx-auto m-4 flex flex-col justify-center items-center ${margin >= 25 ? " font-normal bg-green-600" : "bg-red-600"} border shadow-lg py-10 px-4 w-fit rounded-2xl text-white`}>
                            <span className="">Lucro Total</span>
                            <span className={`text-2xl `}>{formatCurrency(totlaLucro)}</span>
                        </p> : undefined}

                        {margin && <p className={` text-center ${margin <= 14 ? 'text-red-500' : (margin > 15 && margin < 35) ? 'text-orange-500' : 'text-green-500'}`}>
                            {margin <= 14
                                ? <span>{margin}% de margem de Lucro, muito baixa, considere recalcular</span>
                                : (margin >= 15 && margin < 35) ? <span>{margin}% de margem de Lucro, arriscado, mas está bom</span>
                                    : <span>{margin}% de margem de Lucro, está optímo</span>}
                        </p>}
                    </div>
                </div>

                <ModalFooter
                    loading={false}
                    stepSended={newProductData?.notLot ? 2 : 1}
                    onCancel={closeModal}
                    onNext={() => { handleSubmit() }}
                    onPrev={() => { typeModal != 'CREATE' ? setStep(step - 1) : setStep(1) }}
                    textButton="Proximo"
                    notSave
                />
            </form> </Form>

        </div>
    )
}