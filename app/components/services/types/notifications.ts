export interface Notification {
    id: string
    title: string
    message: string
    createdAt: string // ISO date string
    read: boolean
  }
  
  export type NotificationStatus = "all" | "unread" | "read"
  