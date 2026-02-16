'use client'

import { useState, useMemo, Dispatch, SetStateAction } from 'react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { BadgeDollarSign, Box, FileText, Loader2, Save } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog'
import { InputWithIcon } from '@/components/lib'
import { useForm } from 'react-hook-form'
import { Form, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { useCategories, useStock, useStore } from '@/store'
import { zodResolver } from '@hookform/resolvers/zod'
import { categoryRegisterSchema, CategoryRegisterType } from '@/lib/validations/category'



export default function ModalRegisterCategory({ openModal, setOpenModal, modalType }: { modalType: 'create' | 'edit' | 'adjust', openModal: boolean, setOpenModal: Dispatch<SetStateAction<boolean>> }) {
    const { loading, createCategory } = useCategories()
    const { currentStore } = useStore()
    const form = useForm<CategoryRegisterType>({
        resolver: zodResolver(categoryRegisterSchema),
        defaultValues: {
            name: '',
        }
    })

    const [selectedProduct, setSelectedProduct] = useState<any>(null)



    const handleSave = async (data: CategoryRegisterType) => {
        if (currentStore?.id)
            if (modalType === 'create')
                await createCategory(currentStore.id, data.name)
        setOpenModal(false)

        // try {
        //     setLoadingAction('save')
        //     if (modalType === 'create') await createProduct(formData) && toast.success('Produto criado!')
        //     if (modalType === 'edit' && selectedProduct) await editProduct(selectedProduct.id, formData) && toast.success('Produto atualizado!')
        //     if (modalType === 'adjust' && selectedProduct) await adjustStock(selectedProduct.id, formData.stock) && toast.success('Stock ajustado!')
        //     refreshStock()
        //     setOpenModal(false)
        // } catch (err: any) {
        //     toast.error(err.message || 'Erro ao salvar')
        // } finally {
        //     setLoadingAction(null)
        // }
    }

    const handleToggleActive = async (product: any) => {
        const confirm = window.confirm(`Tem certeza que deseja ${product.active ? 'desativar' : 'ativar'} este produto?`)
        if (!confirm) return
        // try {
        //     setLoadingAction(`toggle-${product.id}`)
        //     await toggleProductActive(product.id)
        //     toast.success(`Produto ${product.active ? 'desativado' : 'ativado'}!`)
        //     refreshStock()
        // } catch (err: any) {
        //     toast.error(err.message || 'Erro ao atualizar status')
        // } finally {
        //     setLoadingAction(null)
        // }
    }

    return (
        <Dialog open={openModal} onOpenChange={setOpenModal}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        {modalType === 'create' && 'Registrar Categória'}
                        {modalType === 'edit' && 'Editar Produto'}
                        {modalType === 'adjust' && 'Ajustar Stock'}
                    </DialogTitle>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleSave)} >
                        <DialogDescription className="flex flex-col gap-4">
                            {(modalType === 'create' || modalType === 'edit') && (
                                <FormField
                                    name="name"
                                    control={form.control}
                                    render={({ field }) => (
                                        <FormItem>
                                            <InputWithIcon
                                                {...field}
                                                icon={FileText}
                                                not_edit
                                                placeholder="Nome da Categória"
                                            />
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            )}
                        </DialogDescription>
                        <DialogFooter>
                            <Button
                                // onClick={handleSave}
                                className='mx-4 mt-4'
                                disabled={loading}
                            >
                                {loading ? 'Carregando...' : 'Salvar'}
                                {loading ? <Loader2 className='animate-spin' /> : <Save />}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}