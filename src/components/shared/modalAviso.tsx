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
import { ArrowLeft, Loader2, LucideIcon, X } from "lucide-react"
import { Dispatch, ReactNode, SetStateAction } from "react"
import { Separator } from "../ui/separator"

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

  type?: 'outline' | 'ghost' | 'destructive' | 'default' | 'secondary' | 'link'
  size?: 'icon' | 'default' | 'lg' | 'sm'
  tyColor?: 'rota' | 'success'

  cancel?: () => void
  continuar?: () => void
}
export const FreelaAviso: React.FC<iFreelaAviso> = ({
  textButton,
  titulo,
  descricao,
  isCancel,
  isContinuar,
  type,
  tyColor,
  cancel,
  continuar,
  open,
  setOpen,
  Icon,
  size,
  loading,
  notFooter }) => {
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        {(textButton || Icon)
          ?
          <Button variant={type} size={size} className={`${tyColor === 'rota' ? 'bg-amber-800 hover:bg-amber-950'
            : tyColor === 'success' ? 'bg-green-800 hover:bg-green-950' : ''}`}>
            {textButton}
            {Icon ? <Icon /> : undefined}
          </Button>
          : undefined
        }
      </AlertDialogTrigger>
      <AlertDialogContent className="">
        <AlertDialogHeader>

          {titulo ? <AlertDialogTitle className="flex items-center gap-2">
            {titulo.toUpperCase()}
            {Icon ? <Icon /> : null}
          </AlertDialogTitle> : undefined}
          <Separator />
          {descricao ? <AlertDialogDescription>{descricao}</AlertDialogDescription> : undefined}

        </AlertDialogHeader>
        {!notFooter
          ? <AlertDialogFooter>
            <AlertDialogCancel onClick={cancel} disabled={loading}>
              {isCancel ? <X /> : <ArrowLeft />}
              {isCancel ? 'Cancelar' : 'Voltar'}
            </AlertDialogCancel>

            {<AlertDialogAction className={`${tyColor === 'rota' ? 'bg-amber-800 hover:bg-amber-950'
              : tyColor === 'success' ? 'bg-green-800 hover:bg-green-950' : ''}`}
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                continuar?.()
              }} disabled={loading}>
              {isContinuar ? 'Continuar' : 'Salvar'}
              {loading ? <Loader2 className="animate-spin" /> : Icon ? <Icon /> : null}
            </AlertDialogAction>}
          </AlertDialogFooter>
          : undefined}
      </AlertDialogContent>
    </AlertDialog>
  )
}
