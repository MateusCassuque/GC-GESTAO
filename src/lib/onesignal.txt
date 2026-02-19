import fetch from 'node-fetch'

export async function sendOneSignalToPlayerIds(playerIds: string[], title: string, message: string, url?: string, data?: Record<string, any>) {
  if (!process.env.ONESIGNAL_REST_API_KEY || !process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID) return

  const body = {
    app_id: process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID,
    include_player_ids: playerIds,
    headings: { en: title },
    contents: { en: message },
    data: data || {},
    url: url || undefined,
    ios_badgeType: "Increase",
    ios_badgeCount: 1
  }

  const res = await fetch('https://onesignal.com/api/v1/notifications', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json;charset=utf-8',
      Authorization: `Basic ${process.env.ONESIGNAL_REST_API_KEY}`,
    },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    const txt = await res.text()
    console.error('OneSignal error', res.status, txt)
  }

  return res.json()
}