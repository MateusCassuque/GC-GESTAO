import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { OrderHistory } from "@prisma/client"
import { formatDistanceToNow } from "date-fns"
import { pt } from "date-fns/locale"
import { CheckCircle, Clock, FilePlus, Plus, X } from "lucide-react"

interface IeventTimeProps { atividades: OrderHistory[] }

export const EventeTimeLine: React.FC<IeventTimeProps> = ({ atividades }) => {
    return (
        <Card className="shadow-md rounded-2xl mb-20">
            <CardHeader>
                <CardTitle>Histórico</CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="space-y-3 text-sm">
                    {atividades.map(row => (
                        <li className="flex items-center gap-2 not-sm:text-xs" key={row.id}>
                            {row.tipo == 'finish' ? <CheckCircle className="text-green-500 w-4 h-4" />
                                : row.tipo == 'update' ? <Clock className="text-yellow-500 w-4 h-4" />
                                    : row.tipo == 'new' ? <Plus className="text-green-500 w-4 h-4" />
                                        : <X className="text-red-500 w-4 h-4" />}

                            <span>{row.descricao} {formatDistanceToNow(new Date(row.createdAt), { locale: pt, addSuffix: true, includeSeconds: true })}</span>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    )
}