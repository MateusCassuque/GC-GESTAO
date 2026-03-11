import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Loader2, LucideIcon } from "lucide-react"
import { Dispatch, ReactNode, SetStateAction } from "react"

interface iFreelaAviso {
  open?: boolean
  titulo?: string
  Icon?: LucideIcon
  isCancel?: boolean
  textButton?: string
  descricao?: ReactNode
  isContinuar?: boolean
  loading?: boolean
  setOpen?: Dispatch<SetStateAction<boolean>>
  notFooter?: boolean

  cancel?: () => void
  continuar?: () => void
}
export const FreelaAviso: React.FC<iFreelaAviso> = ({ textButton, titulo, descricao, isCancel, isContinuar, cancel, continuar, open, setOpen, Icon, loading, notFooter }) => {
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        {(textButton || Icon)
          ?
          <Button variant={Icon ? `ghost` : 'outline'} size={Icon ? 'icon' : 'default'}>
            {textButton}
            {Icon ? <Icon className="text-primary" fill="#FFF" /> : undefined}
          </Button>
          : undefined
        }
      </AlertDialogTrigger>
      <AlertDialogContent className="">
        <AlertDialogHeader>
          {titulo ? <AlertDialogTitle>{titulo.toUpperCase()}</AlertDialogTitle> : undefined}
          {descricao ? <AlertDialogDescription>{descricao}</AlertDialogDescription> : undefined}
        </AlertDialogHeader>
        {!notFooter
          ? <AlertDialogFooter>
            <AlertDialogCancel onClick={cancel} disabled={loading}>{isCancel ? 'Cancelar' : 'Voltar'}</AlertDialogCancel>
            {<AlertDialogAction onClick={(e) => {
              e.preventDefault()
              continuar?.()
            }} disabled={loading}>
              {isContinuar ? 'Continuar' : 'Salvar'}
              {loading ? <Loader2 className="animate-spin" /> : undefined}
            </AlertDialogAction>}
          </AlertDialogFooter>
          : undefined}
      </AlertDialogContent>
    </AlertDialog>
  )
}
