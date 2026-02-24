'use client'

import { useUserStore } from "@/store"
import { LogoLoading } from "@/components/layout"
import DashboardComponent from "./components/dashboard"
import StoreDashboardPage from "../(stores)/StoreDashboardPage"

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
              <StoreDashboardPage />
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
