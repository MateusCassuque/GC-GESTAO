"use client"
import { useState } from "react"
import { useStockMovement } from "@/store/stock/useStockModal"
import { Button } from '@/components/ui/button'
import { FileAxis3dIcon, FileChartPieIcon, Plus, ShoppingBag, ShoppingBasket, ShoppingCart, X } from 'lucide-react'
import { InputWithIcon } from '@/components/lib'
import { Form, FormDescription, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { ComboSelect } from './comboSelect'
import { useStock, useStore } from '@/store'
import { zodResolver } from '@hookform/resolvers/zod'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { Input } from "@/components/ui/input"
import { formatCurrency } from "@/lib/utils"
import { ModalFooter } from "../../orders/components/OrderModal/components/ModalFooter"
import { typesMove } from "./StepMovementType"
import z from 'zod'
import { Checkbox } from "@/components/ui/checkbox"
import StepProductHelp from "./StepProductHelp"



export default function StepReview() {
    const { typeModal: type, setStep, step, newProductData, type: typeMove, product, closeModal } = useStockMovement()
    const lot = product?.lots?.find((lt) => lt.id === newProductData?.lotId)
    const { loading, createProduct, updateProduct } = useStock()

    const { currentStore } = useStore()

    const handleSubmit = async () => {
        if (currentStore?.id) {

            const normalData = {
                middleStock: Number.parseInt(newProductData?.middleStock?.toFixed() || ''),
                slowStock: Number.parseInt(newProductData?.slowStock?.toFixed() || ''),
                categoryId: newProductData?.categoryId,
                categoryName: newProductData?.categoryName,
                storeId: currentStore.id,
            }

            if (type === 'EDIT' && true) {
                // const res = await updateProduct(product.id, { ...normalData })
                // if (res) {
                //     setOpne(false)
                // }
                // return
            }

            if (type === 'CREATE') {
                const res = await createProduct({
                    ...normalData,
                    name: newProductData?.name || '',
                    cost: newProductData?.cost || 0,
                    price: newProductData?.price || 0,
                    stock: newProductData?.stock || 0,
                    images: [],

                    expiryAt: newProductData?.expiryAt,
                    variante: newProductData?.variante,
                    description: newProductData?.description

                })

                if (res) {
                    closeModal()
                    return
                }
            }

            if (type === 'AJUST' && product && newProductData) {
                const res = await updateProduct(product.id, {
                    stock: newProductData.stock,
                    cost: newProductData.cost,
                    price: newProductData.price,
                    storeId: currentStore.id,
                    lotId: newProductData.lotId,
                    type: typeMove,
                    expiryAt: newProductData.expiryAt,
                    variante: newProductData.variante
                })

                if (res) {
                    closeModal()
                }

                return
            }
        } else toast.warning('Id do Loja não fornecido, actualiza a página')
    }

    return (
        <>
            <div className={`my-4 overflow-auto`}>
                <div className="p-4 border rounded-lg bg-gray-50 dark:bg-gray-800 space-y-2 not-sm:my-10 not-sm:text-sm">
                    <h3 className="text-2xl text-center font-medium" >{'Resumo'.toUpperCase()}</h3>
                    <p className="border-b p-2 flex justify-between">Produto: &nbsp; <span className={``}>
                        {newProductData?.name || product?.name}
                    </span></p>

                    {newProductData?.categoryName ? <p className="border-b p-2 flex justify-between">
                        <span className="">Categória:</span> <span className={"font-medium"}>#{newProductData.categoryName}</span>
                    </p> : null}

                    <p className="border-b p-2 flex justify-between">Custo Unitário: <span className={"font-normal"}>
                        {formatCurrency(newProductData?.cost || lot?.unitCost || 0)}
                    </span></p>

                    <p className="border-b p-2 flex justify-between">Preço de Venda: <span className={"text-green-600"}>
                        {formatCurrency(newProductData?.price || product?.price || 0)}
                    </span></p>

                    <p className="border-b p-2 flex justify-between">
                        <span className="">Tipo:</span> <span className={"font-normal"}>{typesMove.find(e => e.value === typeMove)?.label}</span>
                    </p>

                    {newProductData?.stock ? <p className="border-b p-2 flex justify-between">
                        <span className="">Quantidade:</span> <span className={"font-normal"}>{newProductData.stock}</span>
                    </p> : null}

                    {newProductData?.lotId ? <p className="border-b p-2 flex justify-between">
                        <span className="">Lot / Variante:</span> <span className={"font-medium"}>#{newProductData.lotId.substring(0, 12)}</span>
                    </p> : null}

                    {newProductData?.middleStock ? <p className="border-b p-2 flex justify-between">
                        <span className="">Stock médio:</span> <span className={"font-medium"}>#{newProductData.middleStock}</span>
                    </p> : null}

                    {newProductData?.slowStock ? <p className="border-b p-2 flex justify-between">
                        <span className="">Stock baixo:</span> <span className={"font-medium"}>#{newProductData.slowStock}</span>
                    </p> : null}

                    {newProductData?.variante?.map((vr: { key: string, valor: string }) => (
                        <p className="border-b p-2 flex justify-between">
                            <span className="">{vr.key}</span> <span className={"font-medium"}>{vr.valor}</span>
                        </p>
                    ))}

                    {newProductData?.description ? <p className="p-2">
                        {newProductData.description}
                    </p> : null}
                </div>
            </div>

            <ModalFooter
                loading={loading}
                onCancel={() => { }}
                onPrev={() => { typeMove === 'ENTRY' && type != 'CREATE' ? setStep(1) : type === 'CREATE' ? setStep(step - 1) : setStep(2) }}
                onNext={() => { handleSubmit() }}
                textButton="Salvar"
                notSave
                stepSended={2}
            />
        </>
    )
}