
export interface INotification {
  id: string
  link: string | null
  read: boolean
  title: string | null
  message: string
  
  createdAt: Date
  
  storeId: string | null
  userid: string | null
}
