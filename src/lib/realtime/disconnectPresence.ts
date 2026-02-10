import { pusher } from '@/lib/pusher-client'
import { useOnlineStore } from '@/store'

export const disconnectPresence = () => {
  pusher.unsubscribe('presence-freelancers')
  useOnlineStore.getState().clearUsers()
}
