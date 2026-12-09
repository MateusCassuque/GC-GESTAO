import { ArrowUpRight, BarChart3, Bike, Package, ShoppingBag, Users } from 'lucide-react'
import { cn } from '@/lib/utils'

const bars = [38, 55, 44, 68, 52, 79, 63, 88, 71, 94, 82, 100]

const orders = [
    { name: 'Vestido Floral', total: '18 500 Kz', status: 'Entregue', tone: 'emerald' },
    { name: 'Ténis Branco', total: '42 000 Kz', status: 'Em rota', tone: 'sky' },
    { name: 'Relógio Premium', total: '95 000 Kz', status: 'Pendente', tone: 'amber' },
]

const toneClass: Record<string, string> = {
    emerald: 'bg-emerald-400/10 text-emerald-300 ring-emerald-400/20',
    sky: 'bg-sky-400/10 text-sky-300 ring-sky-400/20',
    amber: 'bg-amber-400/10 text-amber-300 ring-amber-400/20',
}

export function DashboardMock({ className }: { className?: string }) {
    return (
        <div
            className={cn(
                'relative overflow-hidden rounded-2xl border border-white/12 bg-[#070c19]/95',
                'shadow-[0_50px_120px_-40px_rgba(0,0,0,0.95)]',
                className
            )}
        >
            {/* brilho interior */}
            <div aria-hidden className="pointer-events-none absolute -top-24 left-1/3 h-48 w-72 rounded-full bg-sky-500/20 blur-3xl" />

            {/* barra da janela */}
            <div className="relative flex items-center gap-3 border-b border-white/10 px-4 py-3">
                <div className="flex gap-1.5">
                    <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="size-2.5 rounded-full bg-[#febc2e]" />
                    <span className="size-2.5 rounded-full bg-[#28c840]" />
                </div>
                <div className="mx-auto hidden items-center gap-2 rounded-md border border-white/10 bg-white/5 px-3 py-1 text-[10px] text-slate-400 sm:flex">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    app.kshop.ao/painel
                </div>
                <div className="ml-auto flex gap-1.5 sm:ml-0">
                    <span className="size-5 rounded-md bg-white/5" />
                    <span className="size-5 rounded-md bg-white/5" />
                </div>
            </div>

            <div className="relative grid gap-3 p-3.5 sm:grid-cols-[1.55fr_1fr] sm:p-4">
                {/* coluna principal */}
                <div className="space-y-3">
                    <div className="flex items-end justify-between">
                        <div>
                            <p className="text-[10px] uppercase tracking-[0.16em] text-slate-500">Painel da loja</p>
                            <p className="text-sm font-semibold text-white">Bom dia, Gisela 👋</p>
                        </div>
                        <span className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[10px] text-slate-300">
                            Este mês
                        </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                        <Kpi icon={BarChart3} label="Vendas" value="1,25 M" trend="+18%" />
                        <Kpi icon={ShoppingBag} label="Encomendas" value="324" trend="+12%" />
                        <Kpi icon={Users} label="Clientes" value="89" trend="+7%" />
                    </div>

                    {/* gráfico */}
                    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                        <div className="mb-2 flex items-center justify-between">
                            <p className="text-[10px] font-medium text-slate-400">Receita · últimos 12 dias</p>
                            <span className="text-[10px] font-semibold text-emerald-300">+24,6%</span>
                        </div>
                        <div className="flex h-20 items-end gap-1.5">
                            {bars.map((h, i) => (
                                <div
                                    key={i}
                                    className="flex-1 rounded-t-[3px] bg-gradient-to-t from-sky-600/40 via-sky-400/70 to-cyan-300"
                                    style={{ height: `${h}%`, opacity: 0.45 + (i / bars.length) * 0.55 }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* encomendas */}
                    <div className="space-y-1.5">
                        {orders.map((o) => (
                            <div
                                key={o.name}
                                className="flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.02] px-2.5 py-2"
                            >
                                <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-white/5 text-slate-300">
                                    <Package className="size-3" />
                                </span>
                                <span className="min-w-0 flex-1 truncate text-[11px] font-medium text-slate-200">{o.name}</span>
                                <span className="hidden text-[10px] tabular-nums text-slate-400 sm:block">{o.total}</span>
                                <span className={cn('rounded-full px-2 py-0.5 text-[9px] font-semibold ring-1', toneClass[o.tone])}>
                                    {o.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* coluna lateral */}
                <div className="space-y-3">
                    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                        <p className="text-[10px] font-medium text-slate-400">Meta do mês</p>
                        <p className="mt-1 text-lg font-semibold tabular-nums text-white">78%</p>
                        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                            <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-sky-500 to-cyan-300" />
                        </div>
                        <p className="mt-1.5 text-[9px] text-slate-500">Kz 1,25M de Kz 1,6M</p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                        <p className="mb-2 text-[10px] font-medium text-slate-400">Atividade</p>
                        <ul className="space-y-2.5">
                            <Activity icon={ShoppingBag} text="Nova encomenda" when="agora" tone="text-sky-300" />
                            <Activity icon={Bike} text="Entregador a caminho" when="3 min" tone="text-orange-300" />
                            <Activity icon={Users} text="Novo cliente registado" when="12 min" tone="text-emerald-300" />
                        </ul>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-gradient-to-br from-sky-500/15 to-transparent p-3">
                        <p className="text-[10px] text-slate-300">Próximo pagamento</p>
                        <p className="mt-0.5 text-sm font-semibold text-white">Kz 480 000</p>
                        <p className="text-[9px] text-slate-400">sexta, 12 de Dez</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export function StorefrontMock({ className }: { className?: string }) {
    return (
        <div
            className={cn(
                'relative overflow-hidden rounded-2xl border border-white/12 bg-[#070c19]/95',
                'shadow-[0_50px_120px_-40px_rgba(0,0,0,0.95)]',
                className
            )}
        >
            <div aria-hidden className="pointer-events-none absolute -top-24 right-1/4 h-48 w-64 rounded-full bg-orange-500/15 blur-3xl" />

            {/* barra do browser */}
            <div className="relative flex items-center gap-3 border-b border-white/10 px-4 py-3">
                <div className="flex gap-1.5">
                    <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="size-2.5 rounded-full bg-[#febc2e]" />
                    <span className="size-2.5 rounded-full bg-[#28c840]" />
                </div>
                <div className="mx-auto hidden items-center gap-2 rounded-md border border-white/10 bg-white/5 px-3 py-1 text-[10px] text-slate-400 sm:flex">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    kshop.ao/dza-tudo
                </div>
                <div className="ml-auto flex gap-1.5 sm:ml-0">
                    <span className="size-5 rounded-md bg-white/5" />
                    <span className="size-5 rounded-md bg-white/5" />
                </div>
            </div>

            <div className="relative p-4">
                {/* cabeçalho da loja */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-400 to-blue-700 text-xs font-bold text-white">
                            D
                        </span>
                        <div>
                            <p className="text-[11px] font-semibold text-white">Dza-Tudo</p>
                            <p className="text-[9px] text-slate-500">Moda & acessórios</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="rounded-md border border-white/10 px-2 py-1 text-[9px] text-slate-300">Pesquisar</span>
                        <span className="flex size-6 items-center justify-center rounded-md bg-white/5 text-slate-300">
                            <ShoppingBag className="size-3" />
                        </span>
                    </div>
                </div>

                {/* banner */}
                <div className="mt-3 overflow-hidden rounded-xl border border-white/10 bg-gradient-to-r from-sky-600/30 via-blue-700/20 to-transparent p-3.5">
                    <p className="text-[9px] uppercase tracking-[0.16em] text-sky-300">Colecção de Dezembro</p>
                    <p className="mt-1 max-w-[16rem] text-sm font-semibold leading-snug text-white">
                        Peças novas todas as semanas
                    </p>
                    <span className="mt-2 inline-block rounded-md bg-white px-2.5 py-1 text-[9px] font-semibold text-[#05070f]">
                        Ver colecção
                    </span>
                </div>

                {/* grelha de produtos */}
                <div className="mt-3 grid grid-cols-3 gap-2">
                    {[
                        { n: 'Vestido Floral', p: '18 500 Kz', g: 'from-sky-500/35' },
                        { n: 'Ténis Branco', p: '42 000 Kz', g: 'from-cyan-400/30' },
                        { n: 'Relógio', p: '95 000 Kz', g: 'from-orange-500/30' },
                    ].map((p) => (
                        <div key={p.n} className="overflow-hidden rounded-lg border border-white/[0.08] bg-white/[0.02]">
                            <div className={cn('aspect-[4/5] bg-gradient-to-br to-transparent', p.g)} />
                            <div className="px-2 py-1.5">
                                <p className="truncate text-[9px] font-medium text-slate-200">{p.n}</p>
                                <p className="text-[9px] tabular-nums text-slate-500">{p.p}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

function Kpi({ icon: Icon, label, value, trend }: { icon: any; label: string; value: string; trend: string }) {
    return (
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
            <div className="flex items-center justify-between">
                <Icon className="size-3.5 text-sky-300" />
                <span className="text-[9px] font-semibold text-emerald-300">{trend}</span>
            </div>
            <p className="mt-2 text-sm font-semibold tabular-nums text-white">{value}</p>
            <p className="text-[9px] text-slate-500">{label}</p>
        </div>
    )
}

function Activity({ icon: Icon, text, when, tone }: { icon: any; text: string; when: string; tone: string }) {
    return (
        <li className="flex items-center gap-2">
            <Icon className={cn('size-3 shrink-0', tone)} />
            <span className="min-w-0 flex-1 truncate text-[10px] text-slate-300">{text}</span>
            <span className="text-[9px] text-slate-500">{when}</span>
        </li>
    )
}
