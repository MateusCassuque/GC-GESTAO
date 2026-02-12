'use client'

import { useUserStore } from "@/store"
import { LogoLoading } from "@/components/layout"
import AdminDashboard from "@/components/admin/dashboard"
import DashboardComponent from "./components/dashboard"

export default function HomePageProfile() {
  const { currentUser, loading } = useUserStore()


  return (
    <>
      {loading ?
        <LogoLoading />
        : (
          <>
            {currentUser?.role == 'ADMIN' ? (
              <DashboardComponent />

            ) : currentUser?.role == 'STORE_OWNER' ? (
              <p>custumer Page</p>
            ) : currentUser?.role == 'DELIVERY' ? (
              <p>Delivery Page</p>
            ) : currentUser?.role == 'STORE_STAFF' ? (
              <p>Store staff user Page</p>
            ) : (
              <p>Custumer Page</p>
            )}
          </>
        )}
    </>

  )
}
