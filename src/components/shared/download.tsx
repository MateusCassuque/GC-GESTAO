
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { DatabaseBackup, Download, FileArchiveIcon, FileText } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'


interface IProps {
  onPDF: () => void
  onCSV: () => void
  onEXCEL: () => void
}


export const DownloadList: React.FC<IProps> = ({ onCSV, onEXCEL, onPDF }) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="h-8 w-8 p-0">
          <Download className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Exportar Em</DropdownMenuLabel>
        <Separator />

        <DropdownMenuItem onClick={(e) => {
          e.stopPropagation()
          e.preventDefault()
          onEXCEL()
        }}><FileArchiveIcon /> EXCEL </DropdownMenuItem>
        <Separator />
        <DropdownMenuItem onClick={(e) => {
          e.stopPropagation()
          e.preventDefault()
          onPDF()
        }}><FileText /> PDF</DropdownMenuItem>

        <Separator />
        <DropdownMenuItem onClick={(e) => {
          e.stopPropagation()
          e.preventDefault()
          onCSV()
        }}><DatabaseBackup /> CSV </DropdownMenuItem>

      </DropdownMenuContent>
    </DropdownMenu>
  )
}
