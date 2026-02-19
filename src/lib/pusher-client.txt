import Pusher from 'pusher-js'

export const pusher = new Pusher(process.env.NEXT_PUBLIC_PUSHER_KEY!, {
  cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
  authEndpoint:'/api/pusher/auth',
  channelAuthorization: {
    transport: 'ajax',
    endpoint: '/api/pusher/auth',
    customHandler: async ({ socketId, channelName }) => {
      const response = await fetch('/api/pusher/auth', {
        method: 'POST',
        credentials: 'include', // 👈 envia cookie JWT
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          socket_id: socketId,
          channel_name: channelName,
        }),
      })
      return await response.json()
    },
  },
})
