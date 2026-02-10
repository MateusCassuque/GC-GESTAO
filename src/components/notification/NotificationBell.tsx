'use client'
import { useNotificationStore } from '@/store/notificationStore'
import { Bell } from 'lucide-react'
import { useEffect, useState } from 'react'
import NotificationDropdown from './NotificationDropdown'
import { useCategoryStore, useUserStore } from '@/store'

export default function NotificationBell() {
  const { unreadCount, setList, setAdminList } = useNotificationStore()
  const { userSkills } = useCategoryStore()
  const [open, setOpen] = useState(false)

  const { currentUser } = useUserStore()
  const categoryId = currentUser?.role == 'FREELANCER' && userSkills.length ? userSkills[0].skill.categoryId : undefined

  const handleOnClose = (value: boolean) => {
    setOpen(value)
  }

  useEffect(() => {
    currentUser?.role == 'ADMIN' ? setAdminList(currentUser) : setList(currentUser?.id || '', categoryId ? true : false, categoryId)
  }, [currentUser, setList, categoryId, userSkills])

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="p-2 rounded-full bg-card hover:bg-muted/75">
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] px-1 rounded-full">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {open && <NotificationDropdown onClose={handleOnClose} />}
    </div>
  )
}