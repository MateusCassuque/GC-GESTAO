'use client'

import { useOnlineStore, useUserStore } from '@/store'
import Image from 'next/image'

export const OnlineFreelaCard = () => {
  const { users, fetchUsers } = useUserStore()



  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-lg">
      <h2 className="text-lg font-semibold mb-4 text-foreground">
        Freelancers Online ({users.length})
      </h2>

      {users.length === 0 && (
        <p className="text-sm text-muted-foreground">Nenhum freelancer online agora.</p>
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
              <p className="font-medium text-foreground">
                {user.name}
              </p>

              <p className="text-xs text-muted-foreground">{user.email}</p>
            </div>
            <span className="ml-auto w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          </li>
        ))}
      </ul>
    </div>
  )
}