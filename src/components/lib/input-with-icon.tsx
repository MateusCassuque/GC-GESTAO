'use client'

import { Input } from "@/components/ui/input"
import { Eye, EyeClosed, LucideIcon } from "lucide-react"
import { InputHTMLAttributes, useState } from "react"
import { UseFormRegisterReturn } from "react-hook-form"
import { Button } from "../ui/button"

interface InputWithIconProps extends InputHTMLAttributes<HTMLInputElement> {
  icon: LucideIcon
  register?: UseFormRegisterReturn
  password?: boolean
  not_edit?: boolean
}

export function InputWithIcon({ icon: Icon, register, password, not_edit, ...props }: InputWithIconProps) {
  const [passwordType, setPasswoedType] = useState(true)
  return (
    <>
      {
        password ? (
          <div className={`flex items-center gap-2 ${not_edit ? 'border-0' : 'border'} rounded-lg px-1 py-1`} >
            <Icon size={20} className="text-primary" />
            <Input className="border-0 focus-visible:ring-0" {...props} {...register} type={passwordType ? 'password' : 'text'} />
            <Button onClick={(e) => {
              e.preventDefault()
              setPasswoedType(!passwordType)
            }} variant={'ghost'}> {passwordType ? <Eye className="text-primary" /> : <EyeClosed className="text-primary" />} </Button>
          </div>
        ) : (
          <div className={`flex items-center gap-2 ${not_edit ? 'border-0' : 'border'} rounded-lg px-1 py-1`}>
            <Icon size={20} className="text-primary" />
            <Input className="border-0 focus-visible:ring-0" {...props} {...register} />
          </div>
        )
      }
    </>
  )
}
