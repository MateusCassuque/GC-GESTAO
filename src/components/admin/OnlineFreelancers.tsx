'use client'

import Image from 'next/image'
import {  useState } from 'react'
import { useOnlineStore } from '@/store'

export const OnlineFreelancers = () => {
  const [filter, setFilter] = useState<string | null>(null)
  const onlineUsers = useOnlineStore((s) => s.onlineUsers)

  // const skillsSet = new Set(
  //   onlineUsers.flatMap((u) => u.skills || [])
  // )

  // const filteredUsers = filter
  //   ? onlineUsers.filter((u) => u.skills.includes(filter))
  //   : onlineUsers

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground">
          Online ({onlineUsers.length})
        </h2>
        <select
          className="text-sm border border-border rounded-md p-1"
          onChange={(e) =>
            setFilter(e.target.value || null)
          }
        >
          <option value="">Todas as categorias</option>
          {/* {[...skillsSet].map((skill) => (
            <option key={skill} value={skill}>
              {skill}
            </option>
          ))} */}
        </select>
      </div>

      {/* {filteredUsers.length === 0 && (
        <p className="text-sm text-muted-foreground">Nenhum freelancer com esta categoria.</p>
      )} */}

      <ul className="space-y-4">
        {onlineUsers.map((user) => (
          <li
            key={user.id}
            className="flex items-center gap-4 border-b pb-3 border-border"
          >
            <Image
              src={user.avatar || '/default-avatar.png'}
              alt={user.name}
              width={42}
              height={42}
              className="rounded-full"
            />
            <div className="flex-1">
              <p className="font-medium text-foreground">
                {user.name}
              </p>
              <p className="text-xs text-muted-foreground">{user.email}</p>
              <p className="text-xs text-muted-foreground italic">
                Online há
                {/* {formatDistanceToNow(new Date(user.joinedAt), { addSuffix: false, locale: pt })} */}
              </p>
              <div className="flex flex-wrap gap-1 mt-1">
                {/* {user.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground"
                  >
                    {skill}
                  </span>
                ))} */}
              </div>
            </div>
            <div className="flex gap-2">
              <button
                className="text-xs px-2 py-1 bg-primary text-white rounded-md"
                onClick={() => window.location.href = `/freelancer/${user.id}`}
              >
                Ver Perfil
              </button>
              <button
                className="text-xs px-2 py-1 border border-border text-foreground rounded-md"
                onClick={() => console.log('Abrir chat com', user.name)}
              >
                Mensagem
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}