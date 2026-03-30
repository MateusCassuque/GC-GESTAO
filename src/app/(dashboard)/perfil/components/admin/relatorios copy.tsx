import { useState } from 'react'
import { Home, Users, Store, CreditCard, Package, Settings, Bell, Search } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

const menu = [
    { name: 'Dashboard', icon: Home },
    { name: 'Payments', icon: CreditCard },
    { name: 'Stores', icon: Store },
    { name: 'Users', icon: Users },
    { name: 'Orders', icon: Package },
    { name: 'Settings', icon: Settings }
]

const transactionsMock = [
    { id: 'TX001', user: 'Mateus', store: 'Loja A', amount: '12000 Kz', status: 'success', method: 'wallet' },
    { id: 'TX002', user: 'Ana', store: 'Loja B', amount: '8500 Kz', status: 'pending', method: 'multicaixa' },
    { id: 'TX003', user: 'Carlos', store: 'Loja C', amount: '22000 Kz', status: 'failed', method: 'wallet' }
]

function StatusBadge({ status }: { status: string }) {
    if (status === 'success') return <Badge className="bg-green-500">Sucesso</Badge>
    if (status === 'pending') return <Badge className="bg-yellow-500">Pendente</Badge>
    return <Badge variant="destructive">Falhou</Badge>
}

export default function AdminPage() {
    const [active, setActive] = useState('Dashboard')
    const [selectedTx, setSelectedTx] = useState<any>(null)

    return (
        <div className="flex h-screen bg-muted/40">
            {/* Main */}
            <main className="flex-1 flex">
                <div className="flex-1 flex flex-col">
                    {/* Topbar */}
                    <div className="flex items-center justify-between border-b p-4 bg-background">
                        <div className="flex items-center gap-3">
                            <Search size={18} />
                            <Input placeholder="Pesquisar..." className="w-64" />
                        </div>

                        <div className="flex items-center gap-4">
                            <Bell />
                            <div className="w-8 h-8 bg-primary rounded-full" />
                        </div>
                    </div>

                    <div className="p-6 overflow-y-auto flex-1">
                        <h1 className="text-2xl font-semibold mb-6">{active}</h1>

                        {/* Payments PRO */}
                        {active === 'Payments' && (
                            <Card>
                                <CardContent className="p-6 space-y-4">
                                    <div className="flex justify-between items-center">
                                        <h2 className="text-lg font-semibold">Transações</h2>
                                        <Button>Exportar</Button>
                                    </div>

                                    <div className="flex gap-2">
                                        <Input placeholder="Buscar transação" />
                                        <Button variant="outline">Filtros</Button>
                                    </div>

                                    <div className="border rounded-lg overflow-hidden">
                                        <table className="w-full text-sm">
                                            <thead className="bg-muted">
                                                <tr>
                                                    <th className="p-2 text-left">ID</th>
                                                    <th className="p-2 text-left">Usuário</th>
                                                    <th className="p-2 text-left">Loja</th>
                                                    <th className="p-2 text-left">Valor</th>
                                                    <th className="p-2 text-left">Status</th>
                                                    <th className="p-2 text-left">Método</th>
                                                    <th className="p-2" />
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {transactionsMock.map(tx => (
                                                    <tr key={tx.id} className="border-t">
                                                        <td className="p-2">{tx.id}</td>
                                                        <td className="p-2">{tx.user}</td>
                                                        <td className="p-2">{tx.store}</td>
                                                        <td className="p-2">{tx.amount}</td>
                                                        <td className="p-2"><StatusBadge status={tx.status} /></td>
                                                        <td className="p-2">{tx.method}</td>
                                                        <td className="p-2 text-right">
                                                            <Button size="sm" variant="outline" onClick={() => setSelectedTx(tx)}>Ver</Button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>

                {/* Drawer */}
                {selectedTx && (
                    <div className="w-96 border-l bg-background p-6 space-y-4">
                        <div className="flex justify-between items-center">
                            <h2 className="text-lg font-semibold">Detalhes</h2>
                            <Button variant="ghost" onClick={() => setSelectedTx(null)}>X</Button>
                        </div>

                        <div className="space-y-2 text-sm">
                            <p><strong>ID:</strong> {selectedTx.id}</p>
                            <p><strong>Usuário:</strong> {selectedTx.user}</p>
                            <p><strong>Loja:</strong> {selectedTx.store}</p>
                            <p><strong>Valor:</strong> {selectedTx.amount}</p>
                            <p><strong>Status:</strong> {selectedTx.status}</p>
                            <p><strong>Método:</strong> {selectedTx.method}</p>
                        </div>

                        <div className="flex flex-col gap-2">
                            <Button variant="destructive">Reverter pagamento</Button>
                            <Button variant="outline">Marcar como fraude</Button>
                            <Button variant="outline">Bloquear usuário</Button>
                        </div>
                    </div>
                )}
            </main>
        </div>
    )
}

