'use client'

import { useStore, useUserStore } from "@/store"
import { LogoLoading } from "@/components/layout"
import DashboardComponent from "./components/Admin"
import DashboardPage from "../(stores)/dashboard"
import DeliveryShowPage from "../parceiros/[parceiroId]/page"
import Panding from "./components/pandingAlert"
import { usePayments } from "@/store/plan"
import { useEffect } from "react"
import CustomersOrdersPage from "../orders/customer/page"
import OrdersPage from "../orders/page"

export default function HomePageProfile() {
  const { currentUser, loading } = useUserStore()
  const { currentStore } = useStore()
  const { fetchPaymentByStore, isLoading } = usePayments()

  useEffect(() => {
    if (currentStore?.id) fetchPaymentByStore(currentStore.id)
  }, [currentStore, currentUser?.id])

  return (
    <>
      {(loading || isLoading) ?
        <LogoLoading />
        : (
          <>

            {currentUser?.isDefault ?
              <p className="not-sm:text-sm text-orange-400 text-center p-2">
                ⚠ A tua palavra passe actual é a padrão do sistema (tudoAqui123#). Altere-a imediatamente em Definições - Privacidade
              </p> : null
            }

            {currentUser?.role == 'ADMIN' ? (
              <DashboardComponent />

            ) : currentUser?.role == 'STORE_OWNER' ? (
              <>
                {currentStore?.isActive != false ?
                  <DashboardPage />
                  : <div className="h-screen w-full flex items-center justify-center">
                    <Panding />
                  </div>
                }
              </>
            ) : currentUser?.role == 'DELIVERY' ? (
              <DeliveryShowPage />
            ) : currentUser?.role == 'STORE_STAFF' ? (
              <>
                {currentStore?.isActive ?
                  <p>Store staff user Page</p>
                  : <></>
                }
              </>
            ) : currentUser?.role == 'CUSTOMER' ? (
              <CustomersOrdersPage />
            ) : currentUser?.role == 'STORE_SALES' ? (
              <OrdersPage />
            ) : null}
          </>
        )}
    </>

  )
}
