// import { auth } from "@/auth"
'use client'
import { TabNavigation } from "@/components"
import { DropMenu } from "@/components/layout"
import { BackButton } from "@/components/layout/backButton"
import { Sidebar } from "@/components/shared"
import { useCategoryStore,  useRedeSocialStore, useUserStore } from "@/store"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

export default function DashboardLayout({ children, }: { children: React.ReactNode }) {
  const { authenticateUser, currentUser } = useUserStore()
  const { getRedes } = useRedeSocialStore()
  const { getUseSkills } = useCategoryStore()

  const [notNavigation, setNotNavigation] = useState(false)

  useEffect(() => {
    authenticateUser()
  }, [authenticateUser])

  useEffect(() => {
    if (currentUser?.pessoa?.id) {
      getRedes(currentUser.pessoa.id)
    }
  }, [getRedes, currentUser, authenticateUser])


  useEffect(() => {
    if (currentUser?.pessoa?.id && currentUser.role == 'FREELANCER') {
      getUseSkills(currentUser.pessoa.id)
    }
  }, [getUseSkills, currentUser, authenticateUser])

  const path = usePathname()

  useEffect(() => {
    setNotNavigation((path.endsWith('chat')))
  }, [notNavigation, path])


  return (
    <main>

      <div className="flex items-start">
        <Sidebar role={currentUser?.role || ''} />


        {/* Drop dawn Menu fixed right */}
        <div className="fixed z-50 top-4 right-4">
          <DropMenu />
        </div>

        <div className="border-l w-full min-h-screen scroll-auto">
          {children}
        </div>

        {notNavigation ? <div className="sm:hidden"><BackButton /></div> :
          <TabNavigation role={currentUser?.role || ''} />
        }
      </div>
    </main>
  )
}