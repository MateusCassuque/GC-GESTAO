
export interface INotification {
  id: string
  link: string | null
  read: boolean
  title: string | null
  message: string

  createdAt: Date

  storeId: string | null
  customerId?: string | null
  userId: string | null
}


export interface INotificationsCreate {
  title: string,
  message: string,
  link?: string,
  storeId?: string | null,
  customerId?: string | null
  userId?: string | null
}