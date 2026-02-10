'use client'

import { useUserStore } from "@/store"
import { useEffect } from "react"
import FreelancerPage from "../../freelancer/Freelapage"
import ClientPage from "../../client/Clientpage"
import { useParams } from "next/navigation"
import { LogoLoading } from "@/components/layout"

export default function ProfilePage() {
  const { userId } = useParams()
  const { fetchUserById, FindedUser, loading } = useUserStore()

  useEffect(() => {
    if (userId)
      fetchUserById(userId?.toString())
  }, [fetchUserById])

  return (
    <>
      {loading ?   //  <div className="flex items-center justify-center w-full h-screen">
        //   <Loader2 className="w-32 h-32 text-primary animate-spin" />
        // </div>
        <LogoLoading /> : (
          <>
            {FindedUser?.role == 'FREELANCER' ? (
              <FreelancerPage userAuth={FindedUser} isNotOwner />
            ) : FindedUser?.role == 'CLIENTE' ? (
              <ClientPage userAuth={FindedUser} isNotOwner />
            ) : undefined}
          </>
        )}
    </>
  )
}
