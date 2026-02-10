// /lib/realtime/connectPresence.ts
import { pusher } from '@/lib/pusher-client'
import { useOnlineStore } from '@/store'

export const connectPresence = () => {
  const channel = pusher.subscribe('presence-freelancers')
  const store = useOnlineStore.getState()

  channel.bind('pusher:subscription_succeeded', (members: any) => {
    const users = members.map((m: any) => ({
      id: m.id,
      ...m.info,
    }))
    store.setUsers(users)
  })

  channel.bind('pusher:member_added', (member: any) => {
    store.addUser({ id: member.id, ...member.info })
  })

  channel.bind('pusher:member_removed', (member: any) => {
    store.removeUser(member.id)
  })
}
