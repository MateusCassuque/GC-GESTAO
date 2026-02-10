'use client'

import { useOnlineStore, useUserStore } from '@/store'
import Image from 'next/image'

export const OnlineFreelaCard = () => {
  const { users, fetchUsers } = useUserStore()



  return (
    <div className="rounded-xl shadow-lg bg-white dark:bg-zinc-900 p-6">
      <h2 className="text-lg font-semibold mb-4 text-zinc-800 dark:text-zinc-100">
        Freelancers Online ({users.length})
      </h2>

      {users.length === 0 && (
        <p className="text-sm text-zinc-500">Nenhum freelancer online agora.</p>
      )}

      <ul className="space-y-3">
        {users.map((user) => (
          <li key={user.id} className="flex items-center gap-3">
            <Image
              src={user.image || '/default-avatar.png'}
              alt={user.name}
              width={36}
              height={36}
              className="rounded-full"
            />

            <div>
              <p className="font-medium text-zinc-800 dark:text-zinc-100">
                {user.name}
              </p>

              <p className="text-xs text-zinc-500">{user.email}</p>
            </div>
            <span className="ml-auto w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          </li>
        ))}
      </ul>
    </div>
  )
}