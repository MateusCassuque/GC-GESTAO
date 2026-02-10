// components/OneSignalManager.tsx
'use client'

import { useEffect } from 'react'

export default function OneSignalManager({ userId }: { userId: string }) {
  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID) return

    const script = document.createElement('script')
    script.src = 'https://cdn.onesignal.com/sdks/OneSignalSDK.js'
    script.async = true
    document.head.appendChild(script)

    script.onload = () => {
      // @ts-ignore
      window.OneSignal = window.OneSignal || []
      // @ts-ignore
      OneSignal.push(async () => {
        // @ts-ignore
        OneSignal.init({
          appId: process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID,
          allowLocalhostAsSecureOrigin: true,
          notifyButton: { enable: true },
        })

        // pedir permissão e obter playerId
        // @ts-ignore
        const isEnabled = await OneSignal.isPushNotificationsEnabled()
        if (!isEnabled) {
          // @ts-ignore
          await OneSignal.showNativePrompt()
        }

        // @ts-ignore
        const playerId = await OneSignal.getUserId()
        if (playerId) {
          // enviar para o backend para associar ao user
          await fetch('/api/onesignal/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId, playerId }),
          })
        }
      })
    }

    return () => {
      document.head.removeChild(script)
    }
  }, [userId])

  return null
}