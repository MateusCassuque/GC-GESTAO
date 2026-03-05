'use client'

import { useNotificationStore } from "@/store/notificationStore"
import { formatDistanceToNow } from "date-fns"
import { pt } from "date-fns/locale"
import { BellRingIcon, Loader2 } from "lucide-react"
import Link from "next/link"

export default function NotificationDropdown({ onClose }: { onClose: (open: boolean) => void }) {
  const { list, markAllRead, markRead, loading } = useNotificationStore()

  return (
    <div className="absolute sm:-right-15 not-sm:-left-41.25 not-sm:[text-sx]: mt-3 w-80  sm:w-96 bg-white dark:bg-neutral-900 rounded-xl shadow-lg p-3 z-50">
      <div className="flex justify-between items-center mb-2">
        <h4 className="font-semibold">Notificações</h4>
        <button disabled={loading} onClick={() => { markAllRead(list) }} className="text-sm text-primary cursor-pointer">{loading ? <Loader2 className="animate-spin" /> : 'Marcar todas'}</button>
      </div>

      <div className="space-y-2 max-h-90 overflow-y-auto">
        {list.length === 0 && <p className="text-sm text-muted-foreground">Sem notificações</p>}
        {list.map(n => (
          <div key={n.id} className={`p-2 rounded-xl ${n.read ? 'opacity-70' : 'bg-primary/5'}`}>
            <Link href={n.link || ''} onClick={() => {
              onClose(false)
              markRead(n.id)
            }}>
              <div className="font-extralight">{n.title}</div>
              <div className="text-sm text-muted-foreground flex gap-1 items-center my-2"><BellRingIcon className="text-yellow-500 sm:w-4 sm:h-4" /> {n.message}</div>
            </Link>
            <div className="text-xs text-gray-400">{formatDistanceToNow(new Date(n.createdAt), { addSuffix: true, includeSeconds: true, locale: pt })}</div>
          </div>
        ))}
      </div>
    </div>
  )
}