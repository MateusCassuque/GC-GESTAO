'use client'
import { useEffect, useState } from "react"
import { Check, Loader2, X } from "lucide-react"
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"

interface IQuetionDialogProps {
    title: string
    description: string
    yesText?: string
    notText?: string
    onYes?: () => void
    onNot?: () => void
    loading?: boolean
    open: boolean
    yesVariant?: "link" | "default" | "destructive" | "outline" | "secondary" | "ghost"
    // yesIcon: LucideIcon
}

export const QuetionDialog: React.FC<IQuetionDialogProps> = ({ description, title, onNot, onYes, notText, yesText, loading, open, yesVariant }) => {
    const [openD, setOpen] = useState(false)

    useEffect(() => {
        setOpen(open)
    }, [open])

    return (
        <AlertDialog open={openD}>
            {/* <AlertDialogTrigger>Abrir</AlertDialogTrigger> */}
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>{title}</AlertDialogTitle>
                </AlertDialogHeader>

                <AlertDialogDescription className="text-center"> {description} </AlertDialogDescription>

                <AlertDialogFooter className="flex flex-row justify-between">
                    {notText && <AlertDialogCancel disabled={loading} onClick={(e) => {
                        // e.preventDefault()
                        onNot?.()
                    }}>
                        {notText}
                        {loading ? <Loader2 className="animate-spin" /> : <X />} </AlertDialogCancel>
                    }

                    {yesText && <Button variant={yesVariant ? yesVariant : 'default'} disabled={loading} onClick={(e) => {
                        e.preventDefault()
                        onYes?.()
                    }}>
                        {yesText}
                        {loading ? <Loader2 className="animate-spin" /> : <Check />}
                    </Button>}
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}

