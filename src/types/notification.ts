
export interface INotification {
  id: string
  message: string
  read: boolean
  userId?: string | null
  title: string | null
  link?: string | null

  propostaid?: string | null
  categoryid?: string | null
  projetoid?: string | null
  jobid?: string | null

  createdAt: Date
}