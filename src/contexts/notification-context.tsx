import React, { createContext, useContext, useState, useCallback } from 'react'
import type { Notification } from '@/types'
import { v4 as uuidv4 } from 'uuid'

interface NotificationContextType {
  notifications: Notification[]
  unreadCount: number
  addNotification: (notification: Omit<Notification, 'id' | 'userId' | 'read' | 'createdAt'>) => void
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  removeNotification: (id: string) => void
  clearAll: () => void
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

// Initial demo notifications
const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    userId: '1',
    type: 'success',
    title: 'Session Completed',
    message: 'Your evaluation session with Sarah Chen has been successfully analyzed.',
    read: false,
    actionUrl: '/reports/1',
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
  {
    id: '2',
    userId: '1',
    type: 'info',
    title: 'New AI Insights Available',
    message: 'We have generated new insights based on your recent training sessions.',
    read: false,
    actionUrl: '/trainer-dna',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  },
  {
    id: '3',
    userId: '1',
    type: 'warning',
    title: 'Upcoming Session',
    message: 'Your scheduled evaluation with Michael Park starts in 1 hour.',
    read: true,
    actionUrl: '/evaluation',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  },
]

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS)

  const unreadCount = notifications.filter((n) => !n.read).length

  const addNotification = useCallback(
    (notification: Omit<Notification, 'id' | 'userId' | 'read' | 'createdAt'>) => {
      const newNotification: Notification = {
        ...notification,
        id: uuidv4(),
        userId: '1',
        read: false,
        createdAt: new Date().toISOString(),
      }
      setNotifications((prev) => [newNotification, ...prev])
    },
    []
  )

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    )
  }, [])

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }, [])

  const removeNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }, [])

  const clearAll = useCallback(() => {
    setNotifications([])
  }, [])

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        addNotification,
        markAsRead,
        markAllAsRead,
        removeNotification,
        clearAll,
      }}
    >
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotifications() {
  const context = useContext(NotificationContext)
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider')
  }
  return context
}
