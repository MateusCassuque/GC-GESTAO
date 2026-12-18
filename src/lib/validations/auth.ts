// lib/validations/auth.ts
import { UserRole } from "@prisma/client"
import { z } from "zod"

const emailSchema = z
  .string()
  .trim()
  .min(1, "Informe o seu email.")
  .email("Email inválido")

export const passwordSchema = z
  .string()
  .min(8, "A palavra-passe deve ter no mínimo 8 caracteres.")
  .regex(/[A-Z]/, "Deve conter pelo menos uma letra maiúscula.")
  .regex(/[a-z]/, "Deve conter pelo menos uma letra minúscula.")
  .regex(/[0-9]/, "Deve conter pelo menos um número.")
  .regex(/[^A-Za-z0-9]/, "Deve conter pelo menos um caractere especial.")

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Informe a sua palavra-passe."),
})

export const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .max(100, "O nome deve conter no máximo 100 caracteres.")
      .min(3, "O nome deve ter pelo menos 3 caracteres."),
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string().min(1, "Confirme a sua palavra-passe."),
    terms: z
      .boolean()
      .refine((value) => value === true, {
        message: "É necessário aceitar os termos e a política de privacidade.",
      }),
    role: z.enum(
      [UserRole.STORE_OWNER, UserRole.CUSTOMER],
      {
        errorMap: () => ({ message: "Selecione o tipo de conta." }),
      }
    ),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "As palavras-passe não coincidem.",
  })
