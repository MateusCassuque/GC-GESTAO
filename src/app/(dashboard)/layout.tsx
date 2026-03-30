// import { auth } from "@/auth"
'use client'
import { TabNavigation } from "@/components"
import { LogoLoading } from "@/components/layout"
import { BackButton } from "@/components/layout/backButton"
import Topbar from "@/components/layout/dropButton"
import { Sidebar } from "@/components/shared"
import { getTheme } from "@/lib/theme"
import { ThemeProvider } from "@/provider/theme"
import { useUsers, useUserStore } from "@/store"
import { useDashboardStore } from "@/store/stock/dashboard-store"
import { useStore } from "@/store/useStore"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

export default function DashboardLayout({ children, }: { children: React.ReactNode }) {
  const { authenticateUser, currentUser, loading } = useUserStore()
  const { setUserStore, currentStore } = useStore()
  const { fetchKpis, KPI, } = useDashboardStore()
  const { fetchUserById } = useUsers()

  const finalTheme = getTheme(currentStore?.theme)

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

  if (loading) return <LogoLoading />
  return (
    // <ThemeProvider
    //   theme={finalTheme}
    //   key={'foda-se'}
    //   children={(
    //   )} />
    <main>
      <div className="flex items-start">

        {((currentUser?.storeId && currentStore?.isActive) || currentUser?.role === 'ADMIN') ? <div className={`${currentStore?.id || currentUser?.role === 'ADMIN' ? 'hidden md:flex flex-col fixed z-50 top-0 left-0 md:w-[20.7%] lg:w-[12.7%] h-screen bg-card border-r' : ''}`}>
          <Sidebar role={currentUser?.role || ''} />
        </div> : null}

        {/* Drop dawn Menu fixed right */}
        <div className={`${((currentStore?.id && currentStore?.isActive) || currentUser?.role === 'ADMIN') ? 'sm:w-[80%] lg:w-[85%] xl:w-[86.7%] not-sm:w-full' : ''} fixed z-50 top-0 right-0 w-full`}>
          <Topbar />
        </div>

        <div className="border-l w-full h-screen scroll-auto">
          <div className="mt-20 sm:ml-[20%] lg:ml-[12%]">
            {children}
          </div>
        </div>

        {notNavigation ? <div className="sm:hidden"><BackButton /></div> :
          <>
            {(currentStore?.id && currentStore?.isActive) || currentUser?.role === 'ADMIN' ? <TabNavigation role={currentUser?.role || ''} /> : null}
          </>
        }
      </div>
    </main>
  )
}