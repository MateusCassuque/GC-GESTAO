'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { categorySchema, CategoryFormData } from '@/lib/validations'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { motion } from 'framer-motion'
import { CheckCircle, AlertCircle } from 'lucide-react'

type RegisterCategoryFormProps = {
  onSubmit?: (data: CategoryFormData) => Promise<void>
}

export function RegisterCategoryForm({ onSubmit }: RegisterCategoryFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema)
  })

  const [success, setSuccess] = useState(false)

  const handleFormSubmit = async (data: CategoryFormData) => {
    // await onSubmit?(data)
    setSuccess(true)
    setTimeout(() => setSuccess(false), 4000)
  }

  return (
    <motion.form
      onSubmit={handleSubmit(handleFormSubmit)}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4 max-w-md"
    >
      <Input
        {...register('nome')}
        placeholder="Nome da categoria"
        disabled={isSubmitting}
      />
      {errors.nome && (
        <p className="text-red-500 text-sm">{errors.nome.message}</p>
      )}

      <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Registrando...' : 'Registrar Categoria'}
        </Button>
      </motion.div>

      {success && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
        >
          <Alert className="bg-green-50 border-green-400 text-green-800">
              <CheckCircle className="h-5 w-5" />
              <AlertDescription>Categoria registrada com sucesso!</AlertDescription>
          </Alert>
        </motion.div>
      )}
    </motion.form>
  )
}
