import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { useHabit } from './HabitContext'

const NotificationContext = createContext()

const initialState = {
  notifications: [],
  settings: {
    webPush: true,
    sms: false,
    aiReminders: true
  }
}

const notificationReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [action.payload, ...state.notifications].slice(0, 50) // Keep last 50
      }
    
    case 'MARK_READ':
      return {
        ...state,
        notifications: state.notifications.map(notif => 
          notif.id === action.payload ? { ...notif, read: true } : notif
        )
      }
    
    case 'UPDATE_SETTINGS':
      return {
        ...state,
        settings: { ...state.settings, ...action.payload }
      }
    
    default:
      return state
  }
}

export const NotificationProvider = ({ children }) => {
  const [state, dispatch] = useReducer(notificationReducer, initialState)
  const { habits } = useHabit()

  // AI-powered reminder generation
  const generateAIReminder = async (habit) => {
    // Mock AI response - in production, this would call OpenAI API
    const contextualMessages = [
      `Time for your ${habit.name}! Your future self will thank you. 🌟`,
      `Hey! ${habit.name} break time. Small actions, big results! 💪`,
      `${habit.name} reminder: You're building something amazing, one step at a time! ✨`,
      `Don't forget: ${habit.name}. Consistency is your superpower! 🚀`,
      `Your ${habit.name} moment has arrived. Let's keep that streak going! 🔥`
    ]
    
    return contextualMessages[Math.floor(Math.random() * contextualMessages.length)]
  }

  const sendNotification = async (habit, type = 'reminder') => {
    const message = state.settings.aiReminders 
      ? await generateAIReminder(habit)
      : `Time for your ${habit.name}!`

    const notification = {
      id: Date.now().toString(),
      habitId: habit.id,
      type,
      message,
      timestamp: new Date().toISOString(),
      read: false
    }

    dispatch({ type: 'ADD_NOTIFICATION', payload: notification })

    // Web Push Notification
    if (state.settings.webPush && 'Notification' in window) {
      if (Notification.permission === 'granted') {
        new Notification('HabitFlow AI', {
          body: message,
          icon: '/vite.svg',
          badge: '/vite.svg'
        })
      } else if (Notification.permission !== 'denied') {
        const permission = await Notification.requestPermission()
        if (permission === 'granted') {
          new Notification('HabitFlow AI', {
            body: message,
            icon: '/vite.svg',
            badge: '/vite.svg'
          })
        }
      }
    }
  }

  // Schedule habit reminders
  useEffect(() => {
    const scheduleReminders = () => {
      habits.forEach(habit => {
        if (!habit.isActive) return

        // Simple scheduling logic - in production, this would be more sophisticated
        const now = new Date()
        const [hours, minutes] = (habit.time || '09:00').split(':')
        const habitTime = new Date()
        habitTime.setHours(parseInt(hours), parseInt(minutes), 0, 0)

        // If habit time has passed today, schedule for tomorrow
        if (habitTime <= now) {
          habitTime.setDate(habitTime.getDate() + 1)
        }

        const timeUntilReminder = habitTime.getTime() - now.getTime()

        // Only schedule if within the next 24 hours
        if (timeUntilReminder <= 24 * 60 * 60 * 1000) {
          setTimeout(() => {
            sendNotification(habit)
          }, timeUntilReminder)
        }
      })
    }

    // Schedule on component mount and when habits change
    scheduleReminders()

    // Also send periodic motivational reminders (every 2 hours)
    const motivationalInterval = setInterval(() => {
      const activeHabits = habits.filter(h => h.isActive)
      if (activeHabits.length > 0) {
        const randomHabit = activeHabits[Math.floor(Math.random() * activeHabits.length)]
        sendNotification(randomHabit, 'motivation')
      }
    }, 2 * 60 * 60 * 1000) // 2 hours

    return () => {
      clearInterval(motivationalInterval)
    }
  }, [habits, state.settings])

  const markAsRead = (notificationId) => {
    dispatch({ type: 'MARK_READ', payload: notificationId })
  }

  const updateSettings = (settings) => {
    dispatch({ type: 'UPDATE_SETTINGS', payload: settings })
  }

  const value = {
    notifications: state.notifications,
    settings: state.settings,
    sendNotification,
    markAsRead,
    updateSettings
  }

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  )
}

export const useNotification = () => {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider')
  }
  return context
}