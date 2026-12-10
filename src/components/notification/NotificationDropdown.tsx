'use client'

import { useNotificationStore } from "@/store/notificationStore"
import { formatDistanceToNow } from "date-fns"
import { pt } from "date-fns/locale"
import { BellRingIcon, CheckCheck, Loader2 } from "lucide-react"
import Link from "next/link"

export default function NotificationDropdown({ onClose }: { onClose: (open: boolean) => void }) {
  const { list, markAllRead, markRead, loading } = useNotificationStore()

  return (
    <div className="absolute right-0 z-50 mt-3 w-80 overflow-hidden rounded-2xl border border-border bg-card/95 shadow-[0_28px_70px_-28px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:-right-15 sm:w-96 not-sm:-left-41.25 dark:border-white/[0.08] dark:shadow-[0_28px_70px_-28px_rgba(0,0,0,0.95)]">
      <div className="flex items-center justify-between border-b border-border/70 px-4 py-3">
        <h4 className="text-sm font-semibold">Notificações</h4>
        <button
          disabled={loading}
          onClick={() => markAllRead(list)}
          className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-primary transition hover:opacity-80 disabled:opacity-50"
        >
          {loading ? <Loader2 className="size-3.5 animate-spin" /> : <CheckCheck className="size-3.5" />}
          Marcar todas
        </button>
      </div>

      <div className="no-scrollbar max-h-90 space-y-1.5 overflow-y-auto p-2.5">
        {list.length === 0 && (
          <p className="px-2 py-6 text-center text-sm text-muted-foreground">Sem notificações</p>
        )}

        {list.map((n) => (
          <div
            key={n.id}
            className={`rounded-xl p-2.5 transition ${n.read ? "opacity-60" : "bg-primary/[0.07] ring-1 ring-primary/10"}`}
          >
            <Link
              href={n.link || "#"}
              onClick={() => {
                onClose(false)
                markRead(n.id)
              }}
              className="block"
            >
              {n.title ? <div className="text-sm font-medium">{n.title}</div> : null}
              <div className="my-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                <BellRingIcon className="size-4 shrink-0 text-yellow-500" />
                {n.message}
              </div>
            </Link>

            <div className="text-[11px] text-muted-foreground">
              {formatDistanceToNow(new Date(n.createdAt), { addSuffix: true, includeSeconds: true, locale: pt })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
