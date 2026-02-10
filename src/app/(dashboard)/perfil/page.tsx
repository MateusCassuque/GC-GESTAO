'use client'

import { useUserStore } from "@/store"
import FreelancerPage from "../freelancer/Freelapage"
import ClientPage from "../client/Clientpage"
import { LogoLoading } from "@/components/layout"
import AdminDashboard from "@/components/admin/dashboard"

export default function HomePageProfile() {
  const { currentUser, loading } = useUserStore()


  return (
    <>
      {loading ?
        <LogoLoading />
        : (
          <>
            {currentUser?.role == 'ADMIN' ? (
              <AdminDashboard />

            ) : currentUser?.role == 'CLIENTE' ? (
              <ClientPage userAuth={currentUser} />
            ) : currentUser?.role == 'FREELANCER' ? (
              <FreelancerPage userAuth={currentUser} />
            ) : undefined}
          </>
        )}
    </>

  )
}
