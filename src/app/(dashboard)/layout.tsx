// import { auth } from "@/auth"
'use client'
import { TabNavigation } from "@/components"
import { LogoLoading } from "@/components/layout"
import { BackButton } from "@/components/layout/backButton"
import Topbar from "@/components/layout/dropButton"
import { Sidebar } from "@/components/shared"
import { useUsers, useUserStore } from "@/store"
import { useDashboardStore } from "@/store/stock/dashboard-store"
import { useStore } from "@/store/useStore"
import { cn } from "@/lib/utils"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

export default function DashboardLayout({ children, }: { children: React.ReactNode }) {
  const { authenticateUser, currentUser, loading } = useUserStore()
  const { setUserStore, currentStore } = useStore()
  const { fetchKpis, KPI, } = useDashboardStore()
  const { fetchUserById } = useUsers()

  const [notNavigation, setNotNavigation] = useState(false)

  useEffect(() => {
    authenticateUser()
  }, [authenticateUser])

  useEffect(() => {
    if (currentStore?.id && (currentUser?.role === 'ADMIN' || currentUser?.role === 'STORE_OWNER')) {
      fetchKpis(currentStore.id)
    }
  }, [fetchKpis, currentStore, currentUser])

  useEffect(() => {
    if (currentUser?.store?.id) setUserStore(currentUser.store)
  }, [currentUser])

  useEffect(() => {
    if (currentUser?.id && (currentUser?.role === 'DELIVERY' || currentUser?.role === 'STORE_SALES')) fetchUserById(currentUser.id)
  }, [currentUser])

  const path = usePathname()

  useEffect(() => {
    setNotNavigation((path.endsWith('chat')))
  }, [notNavigation, path])

  const showSidebar =
    ((currentUser?.storeId && currentStore?.isActive) || currentUser?.role === 'ADMIN') &&
    Boolean(currentStore?.id || currentUser?.role === 'ADMIN')

  if (loading) return <LogoLoading />

  return (
    <main className="relative min-h-screen bg-background">
      {/* atmosfera de fundo (manchas radiais suaves) */}
      <div aria-hidden className="app-mesh pointer-events-none fixed inset-0 opacity-80" />

      <div className="relative flex min-h-screen">
        {/* 🧭 Sidebar fixa — largura constante em vez de % */}
        {showSidebar ? (
          <aside
            className={cn(
              "fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-sidebar-border",
              "bg-sidebar/80 backdrop-blur-2xl md:flex lg:w-64"
            )}
          >
            <Sidebar role={currentUser?.role || ''} />
          </aside>
        ) : null}

        {/* 📄 Coluna de conteúdo */}
        <div
          className={cn(
            "flex min-w-0 flex-1 flex-col",
            showSidebar && "md:pl-60 lg:pl-64"
          )}
        >
          <Topbar />

          <div className="flex-1 px-3 pb-28 pt-5 sm:px-5 md:pb-10 lg:px-7">
            {children}
          </div>
        </div>

        {/* 📱 Navegação inferior no mobile / botão voltar no chat */}
        {notNavigation ? (
          <div className="sm:hidden"><BackButton /></div>
        ) : (
          <>
            {(currentStore?.id && currentStore?.isActive) || currentUser?.role === 'ADMIN' ? (
              <TabNavigation role={currentUser?.role || ''} />
            ) : null}
          </>
        )}
      </div>
    </main>
  )
}
