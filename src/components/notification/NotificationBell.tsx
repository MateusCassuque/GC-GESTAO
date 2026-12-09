'use client'
import { useNotificationStore } from '@/store/notificationStore'
import { Bell } from 'lucide-react'
import { useEffect, useState } from 'react'
import NotificationDropdown from './NotificationDropdown'
import { useUserStore } from '@/store'

export default function NotificationBell() {
  const { unreadCount, setList, } = useNotificationStore()
  const [open, setOpen] = useState(false)

  const { currentUser } = useUserStore()

  const handleOnClose = (value: boolean) => {
    setOpen(value)
  }

  useEffect(() => {
    if (currentUser) {
      setList(currentUser.id, currentUser.role, currentUser.storeId || undefined)
    }
  }, [currentUser, setList])

  return (
    <div className="relative">
      <button
        aria-label="Notificações"
        onClick={() => setOpen(!open)}
        className="relative inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-ring/50 focus-visible:ring-[3px]"
      >
        <Bell className="size-[18px]" />
        {unreadCount > 0 && (
          <span className="absolute right-1 top-1 flex min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold leading-4 text-white shadow-sm">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {open && <NotificationDropdown onClose={handleOnClose} />}
    </div>
  )
}
