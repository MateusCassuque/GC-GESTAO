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
import { TypeAnimation } from 'react-type-animation'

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
export const FreelaAviso2: React.FC<iFreelaAviso> = ({ textButton, titulo, descricao, isCancel, isContinuar, cancel, continuar, open, setOpen, Icon, loading, notFooter }) => {
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        {(textButton || Icon)
          ?
          <Button variant={Icon ? `ghost` : 'outline'} size={Icon ? 'icon' : 'default'}>
            {textButton}
            {Icon ? <Icon className="text-primary w-28 h-28" fill="#FFF" /> : undefined}
          </Button>
          : undefined
        }
      </AlertDialogTrigger>
      <AlertDialogContent className="shadow-2xl rounded-4xl">
        <AlertDialogHeader>
          {titulo ? <AlertDialogTitle className="text-center m-2">{titulo}
            <span className="text-3xl">
              <TypeAnimation
                sequence={[
                  '😭', 1200,
                  '😃', 700,
                  '😎', 700
                ]}
                wrapper="span"
                repeat={Infinity}
                speed={99}
                cursor={false}
              />
            </span>
          </AlertDialogTitle> : undefined}
          {descricao ? <AlertDialogDescription className="p-2">{descricao}</AlertDialogDescription> : undefined}
        </AlertDialogHeader>
        {!notFooter
          ? <AlertDialogFooter>
            <div className="flex items-center justify-center w-full space-x-8">
              <AlertDialogCancel onClick={cancel} disabled={loading}>{isCancel ? 'Cancelar' : 'Voltar'}</AlertDialogCancel>
              {<AlertDialogAction onClick={(e) => {
                e.preventDefault()
                continuar?.()
              }} disabled={loading}>
                {isContinuar ? 'Continuar' : 'Salvar'}
                {loading ? <Loader2 className="animate-spin" /> : undefined}
              </AlertDialogAction>}
            </div>
          </AlertDialogFooter>
          : undefined}
      </AlertDialogContent>
    </AlertDialog>
  )
}
