'use client'

import { useUserStore } from '@/store'
import { StatCard } from './stat-card'
import { useEffect } from 'react'
import { UsersTable } from './usersTable'
import { BriefcaseBusiness, Users2, Wallet } from 'lucide-react'

export default function AdminDashboard() {
  const { currentUser, users, fetchUsers, internalLoading } = useUserStore()
  // const {getJobWithMessages}=useJobContractStore()

  useEffect(() => {
    if (currentUser?.role == 'ADMIN')
      fetchUsers()
  }, [fetchUsers, currentUser])

  return (
    <div className='w-full'>
      <h1 className="sm:text-2xl p-5  font-bold mb-20 w-full bg-card"></h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 m-4">
        {/* <StatCard icon={Wallet} title="Créditos na plataforma" value={`${balance.totalCredito.toLocaleString()} Kz`} delay={0} /> */}
        <StatCard icon={Users2} title="Usuários" value={users.length} delay={0.3} />
        {/* <StatCard icon={BriefcaseBusiness} title="Projetos ativos" value={projetos.filter(pro => pro.status == 'OPEN' || pro.status == 'SELECTED' || pro.status == 'IN_PROGRESS').length} delay={0.1} />
        <StatCard icon={BriefcaseBusiness} title="Projetos concluídos" value={projetos.filter(pro => pro.status == 'COMPLETED').length} delay={0.2} /> */}
      </div>

      <UsersTable users={users} />
      {/* <AdminAdjustBalanceModal open user={currentUser} onClose={() => { }} /> */}
    </div>
  )
}