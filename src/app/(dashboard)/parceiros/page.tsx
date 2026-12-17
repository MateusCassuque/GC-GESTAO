'use client'

import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
    ChartColumn,
    ChevronDown,
    Filter,
    RefreshCw,
    Search,
    Sparkles,
    UserCheck,
    UserPlus,
    Users,
    UserX,
    X,
} from 'lucide-react'
import { useStore, useUsers, useUserStore } from '@/store'
import { LogoLoading } from '@/components/layout'
import { PageHeader } from '@/components/layout/PageHeader'
import { Toolbar, ToolbarGroup } from '@/components/layout/Toolbar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { DownloadList } from '@/components/shared/download'
import { handleExport } from '@/hooks/export'
import { cn } from '@/lib/utils'
import { UserActions } from './userActions'
import { MemberCard } from './components/team/member-card'
import { TeamComposition } from './components/team/team-composition'
import { TeamHealth } from './components/team/team-health'
import { TeamStatCard } from './components/team/team-stats'
import { TEAM_TABS, roleMeta } from './components/team/team-meta'

type StatusFilter = 'all' | 'ACTIVO' | 'INATIVO'

const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000

export default function UsersPage() {
    const {
        users,
        loading,
        refreshing,
        OpenModal,
        fetchUsers,
        fetchUsersAdmin,
    } = useUsers()
    const { currentStore } = useStore()
    const { currentUser } = useUserStore()

    const [role, setRole] = useState<string>('DELIVERY')
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
    // O resumo começa oculto: primeiro mostramos apenas o essencial.
    const [showSummary, setShowSummary] = useState(false)

    useEffect(() => {
        if (currentUser?.role === 'ADMIN') {
            fetchUsersAdmin()
            return
        }
        if (currentStore?.id) {
            fetchUsers(currentStore.id)
        }
    }, [fetchUsers, fetchUsersAdmin, currentStore?.id, currentUser])

    /* ---------- métricas gerais (clientes fora da equipa) ---------- */
    const metrics = useMemo(() => {
        const list = users ?? []
        const team = list.filter((user) => user.role !== 'CUSTOMER')
        const active = team.filter((user) => user.status === 'ACTIVO').length
        const blocked = team.filter((user) => user.status === 'BLOQUEADO').length
        const banned = team.filter((user) => user.status === 'BANIDO').length
        const complete = team.filter(
            (user) => Boolean(user.telefone && user.address)
        ).length

        const now = Date.now()
        const fresh = team.filter((user) => {
            const created = new Date(user.createdAt).getTime()
            return Number.isFinite(created) && now - created <= THIRTY_DAYS
        }).length

        const newest = [...team].sort(
            (a, b) =>
                new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )[0]

        return {
            team,
            total: team.length,
            active,
            blocked,
            banned,
            inactive: team.length - active,
            complete,
            fresh,
            newest,
            customers: list.length - team.length,
        }
    }, [users])

    const roleSeries = useMemo(() => {
        const counts = new Map<string, number>()
        metrics.team.forEach((user) =>
            counts.set(user.role, (counts.get(user.role) ?? 0) + 1)
        )
        return [...counts.entries()].map(([role, count]) => ({ role, count }))
    }, [metrics.team])

    const activeRate = metrics.total
        ? (metrics.active / metrics.total) * 100
        : 0

    /* ---------- filtros da lista ---------- */
    const statusUsers = useMemo(() => {
        const list = users ?? []
        if (statusFilter === 'all') return list
        if (statusFilter === 'ACTIVO') {
            return list.filter((user) => user.status === 'ACTIVO')
        }
        return list.filter((user) => user.status !== 'ACTIVO')
    }, [users, statusFilter])

    const roleCounts = useMemo(() => {
        const counts: Record<string, number> = {}
        statusUsers.forEach((user) => {
            counts[user.role] = (counts[user.role] ?? 0) + 1
        })
        return counts
    }, [statusUsers])

    const filteredUsers = useMemo(() => {
        const term = search.trim().toLowerCase()
        return statusUsers.filter((user) => {
            if (user.role !== role) return false
            if (!term) return true
            return (
                user.name.toLowerCase().includes(term) ||
                user.email.toLowerCase().includes(term) ||
                (user.telefone ?? '').toLowerCase().includes(term)
            )
        })
    }, [statusUsers, role, search])

    const hasFilters = search.trim().length > 0 || statusFilter !== 'all'

    const resetFilters = () => {
        setSearch('')
        setStatusFilter('all')
    }

    const handleRefresh = () => {
        if (currentUser?.role === 'ADMIN') return fetchUsersAdmin(true)
        if (currentStore?.id) return fetchUsers(currentStore.id, true)
        return Promise.resolve()
    }

    if (loading) return <LogoLoading />

    return (
        <div className="mx-auto max-w-7xl space-y-5">
            <PageHeader
                icon={Users}
                title="Equipa da Loja"
                description={
                    metrics.total > 0
                        ? `${metrics.active} de ${metrics.total} membros com acesso activo${
                              metrics.customers > 0
                                  ? ` · ${metrics.customers} cliente${metrics.customers === 1 ? '' : 's'} registado${metrics.customers === 1 ? '' : 's'}`
                                  : ''
                          }`
                        : 'Gira gerentes, entregadores, parceiros e clientes'
                }
                actions={
                    <>
                        <Button
                            variant="outline"
                            onClick={() => setShowSummary((value) => !value)}
                            aria-expanded={showSummary}
                            aria-controls="team-summary"
                        >
                            <ChartColumn className="mr-2 h-4 w-4" />
                            {showSummary ? 'Ocultar resumo' : 'Ver resumo'}
                            <ChevronDown
                                className={cn(
                                    'ml-1 h-4 w-4 transition-transform duration-300',
                                    showSummary && 'rotate-180'
                                )}
                            />
                        </Button>

                        <DownloadList
                            onCSV={() =>
                                handleExport('csv', 'peaple', filteredUsers)
                            }
                            onEXCEL={() =>
                                handleExport('excel', 'peaple', filteredUsers)
                            }
                            onPDF={() =>
                                handleExport('pdf', 'peaple', filteredUsers)
                            }
                        />

                        <Button
                            onClick={(e) => {
                                e.stopPropagation()
                                e.preventDefault()
                                OpenModal('create')
                            }}
                        >
                            <UserPlus className="mr-2 h-4 w-4" />
                            Novo membro
                        </Button>
                    </>
                }
            />

            {/* ---------- visão geral (oculta por defeito) ---------- */}
            <AnimatePresence initial={false}>
                {showSummary ? (
                    <motion.div
                        id="team-summary"
                        key="team-summary"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{
                            duration: 0.35,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                    >
                        <div className="space-y-5 pb-1">
                            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                                <TeamStatCard
                                    label="Equipa"
                                    value={metrics.total}
                                    icon={Users}
                                    accent="sky"
                                    hint={
                                        metrics.customers > 0
                                            ? `${metrics.customers} cliente${metrics.customers === 1 ? '' : 's'} fora da equipa`
                                            : 'Membros internos da loja'
                                    }
                                />

                                <TeamStatCard
                                    label="Activos"
                                    value={metrics.active}
                                    icon={UserCheck}
                                    accent="emerald"
                                    progress={activeRate}
                                    progressLabel={`${activeRate.toLocaleString(
                                        'pt-PT',
                                        {
                                            maximumFractionDigits: 0,
                                        }
                                    )}% com acesso à loja`}
                                    delay={0.05}
                                />

                                <TeamStatCard
                                    label="Sem acesso"
                                    value={metrics.inactive}
                                    icon={UserX}
                                    accent="rose"
                                    hint={`${metrics.blocked} bloqueado${metrics.blocked === 1 ? '' : 's'} · ${metrics.banned} banido${metrics.banned === 1 ? '' : 's'}`}
                                    delay={0.1}
                                />

                                <TeamStatCard
                                    label="Novos (30 dias)"
                                    value={metrics.fresh}
                                    icon={Sparkles}
                                    accent="violet"
                                    hint="Registos mais recentes"
                                    delay={0.15}
                                />
                            </div>

                            <div className="grid gap-4 xl:grid-cols-3">
                                <TeamComposition
                                    roles={roleSeries}
                                    className="xl:col-span-2"
                                />
                                <TeamHealth
                                    total={metrics.total}
                                    active={metrics.active}
                                    blocked={metrics.blocked}
                                    banned={metrics.banned}
                                    completeProfiles={metrics.complete}
                                    newest={metrics.newest}
                                />
                            </div>
                        </div>
                    </motion.div>
                ) : null}
            </AnimatePresence>

            {/* ---------- pesquisa e filtros ---------- */}
            <Toolbar>
                <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl bg-muted/50 px-3 py-2">
                    <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <Input
                        placeholder="Buscar por nome, email ou telefone..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="h-auto border-0 bg-transparent p-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                    {search ? (
                        <button
                            type="button"
                            onClick={() => setSearch('')}
                            aria-label="Limpar pesquisa"
                            className="flex size-6 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        >
                            <X className="size-3.5" />
                        </button>
                    ) : null}
                </div>

                <ToolbarGroup className="w-full sm:w-auto">
                    <Select
                        value={statusFilter}
                        onValueChange={(value) =>
                            setStatusFilter(value as StatusFilter)
                        }
                    >
                        <SelectTrigger className="w-full sm:w-44">
                            <Filter className="mr-2 size-4" />
                            <SelectValue placeholder="Estado" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Todos os estados</SelectItem>
                            <SelectItem value="ACTIVO">Activos</SelectItem>
                            <SelectItem value="INATIVO">Sem acesso</SelectItem>
                        </SelectContent>
                    </Select>

                    <Button
                        variant="outline"
                        size="icon"
                        onClick={handleRefresh}
                        disabled={refreshing}
                        aria-label="Actualizar equipa"
                    >
                        <RefreshCw
                            className={cn(
                                'size-4',
                                refreshing && 'animate-spin'
                            )}
                        />
                    </Button>
                </ToolbarGroup>
            </Toolbar>

            {/* ---------- membros por função ---------- */}
            <Tabs value={role} onValueChange={setRole}>
                <TabsList className="grid h-auto w-full grid-cols-2 gap-1 p-1 sm:grid-cols-3 lg:grid-cols-6">
                    {TEAM_TABS.map((tab) => {
                        const meta = roleMeta(tab)
                        const Icon = meta.icon
                        const count = roleCounts[tab] ?? 0
                        return (
                            <TabsTrigger
                                key={tab}
                                value={tab}
                                className="gap-1.5 px-2 py-2 text-[11px] sm:text-xs"
                            >
                                <Icon className="size-3.5 shrink-0" />
                                <span className="truncate">{meta.label}</span>
                                <span
                                    className={cn(
                                        'ml-auto min-w-5 rounded-full px-1.5 py-0.5 text-[10px] font-semibold tabular-nums',
                                        role === tab
                                            ? 'bg-background/70 text-foreground'
                                            : 'bg-muted text-muted-foreground'
                                    )}
                                >
                                    {count}
                                </span>
                            </TabsTrigger>
                        )
                    })}
                </TabsList>

                <TabsContent value={role} className="mt-4">
                    {filteredUsers.length ? (
                        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                            {filteredUsers.map((user, index) => (
                                <MemberCard
                                    key={user.id}
                                    user={user}
                                    index={index}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed px-6 py-16 text-center">
                            <span className="flex size-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                                <Users className="size-5" />
                            </span>
                            <p className="text-sm font-semibold">
                                {hasFilters
                                    ? 'Nenhum resultado com estes filtros'
                                    : `Ainda sem ${roleMeta(role).plural.toLowerCase()}`}
                            </p>
                            <p className="max-w-sm text-xs text-muted-foreground">
                                {hasFilters
                                    ? 'Ajuste a pesquisa ou o estado para encontrar a pessoa certa.'
                                    : 'Adicione membros para começar a organizar a equipa da loja.'}
                            </p>
                            <div className="mt-2 flex flex-wrap justify-center gap-2">
                                {hasFilters ? (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={resetFilters}
                                    >
                                        Limpar filtros
                                    </Button>
                                ) : null}
                                <Button
                                    size="sm"
                                    onClick={() => OpenModal('create')}
                                >
                                    <UserPlus className="mr-1.5 size-4" />
                                    Novo membro
                                </Button>
                            </div>
                        </div>
                    )}
                </TabsContent>
            </Tabs>

            <UserActions />
        </div>
    )
}
