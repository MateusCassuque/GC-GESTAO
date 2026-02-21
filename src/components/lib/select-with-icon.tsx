'use client'

import { LucideIcon } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select"
import { RefAttributes } from "react"
import { SelectContentProps } from "@radix-ui/react-select"

interface SelectWithIconProps {
  icon: LucideIcon
  placeholder: string
  options: { value: string; label: string }[]
  value?: string
  not_edit?: boolean
  onChange: (value: string) => void
  readonly?:boolean
}

export function SelectWithIcon({
  icon: Icon,
  placeholder,
  options,
  value,
  onChange,
  not_edit,
  readonly
}: SelectWithIconProps) {
  return (
    <div className={`flex items-center gap-2 ${not_edit ? 'border-0' : 'border'} rounded-lg px-1 py-1 w-fit`}>
      <Icon size={20} className="text-primary" />
      <Select disabled={readonly} value={value} onValueChange={onChange}>
        <SelectTrigger className="border-0 focus:ring-0 text-primary">
          <SelectValue placeholder={placeholder} />
          {/* {placeholder} */}
        </SelectTrigger>
        <SelectContent >
          {options.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
