'use client'

import { useUserStore } from "@/store"
import { LogoLoading } from "@/components/layout"
import DashboardComponent from "./components/dashboard"
import DashboardPage from "../(stores)/dashboard"
import DeliveryShowPage from "../parceiros/[parceiroId]/page"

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
              // <StoreDashboardPage />
              <DashboardPage />
            ) : currentUser?.role == 'DELIVERY' ? (
              <DeliveryShowPage />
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
