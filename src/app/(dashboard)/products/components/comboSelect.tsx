'use client'

import * as React from "react"
import { Boxes, Check, ChevronsUpDown, Plus, Trash2 } from "lucide-react"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
} from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import ModalRegisterCategory from "./registercategoryModel"
import { useState } from "react"

interface ComboboxProps {
    options: { label: string, value: string }[]
    value?: string | null
    onValueChange?: (value: string) => void
    placeholder?: string
    overflow?: boolean
}

export function ComboSelect({ options, value, onValueChange, placeholder, overflow }: ComboboxProps) {
    const [openModal, setOpenModal] = useState(false)
    const [open, setOpen] = React.useState(false)
    const selectedLabel = options.find(opt => opt.value === value)?.label

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className="w-full justify-between text-primary"
                >
                    {selectedLabel || placeholder || "Selecionar"}
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
            </PopoverTrigger>

            <PopoverContent className="w-full p-0">
                <Command>
                    <CommandInput placeholder="Pesquisar..." className="h-9" />
                    <CommandEmpty>Nenhum item encontrado.</CommandEmpty>
                    <CommandGroup className={`max-h-96 h-fit ${overflow ? 'overflow-y-auto' : 'overflow-hidden'}`}>
                        {options.map((option) => (
                            <CommandItem
                                key={option.value}
                                value={option.label}
                                onSelect={() => {
                                    onValueChange?.(option.value)
                                    setOpen(false)
                                }}
                                className="cursor-pointer"
                            >
                                <Check
                                    className={cn(
                                        "mr-2 h-4 w-4",
                                        value === option.value ? "opacity-100" : "opacity-0"
                                    )}
                                />
                                <Boxes />
                                {option.label}
                                {/* <Check
                                    className={cn(
                                        "text-end ml-2 h-4 w-4",
                                        value === option.value ? "opacity-100" : "opacity-0"
                                    )}
                                /> */}
                            </CommandItem>
                        ))}
                        {/* <CommandItem
                            key={'add'}
                            className="cursor-pointer"
                        >
                            <Button variant={'link'} onClick={(e) => {
                                e.preventDefault()
                                setOpenModal(true)
                            }}><Plus />Adicionar Categória</Button>
                        </CommandItem> */}
                    </CommandGroup>
                </Command>
            </PopoverContent>

            <ModalRegisterCategory
                modalType="create"
                openModal={openModal}
                setOpenModal={setOpenModal}
            />
        </Popover>
    )
}
