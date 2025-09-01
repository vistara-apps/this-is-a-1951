import React, { createContext, useContext, useReducer, useEffect } from 'react'

const HabitContext = createContext()

const initialState = {
  habits: [],
  habitProgress: {},
  user: {
    id: 'user1',
    email: 'user@example.com',
    preferences: {
      notifications: true,
      aiReminders: true
    }
  }
}

const habitReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_HABIT':
      return {
        ...state,
        habits: [...state.habits, action.payload]
      }
    
    case 'UPDATE_HABIT':
      return {
        ...state,
        habits: state.habits.map(habit => 
          habit.id === action.payload.id ? action.payload : habit
        )
      }
    
    case 'DELETE_HABIT':
      return {
        ...state,
        habits: state.habits.filter(habit => habit.id !== action.payload),
        habitProgress: Object.fromEntries(
          Object.entries(state.habitProgress).filter(([key]) => key !== action.payload)
        )
      }
    
    case 'MARK_HABIT_COMPLETE':
      const { habitId, timestamp } = action.payload
      const currentProgress = state.habitProgress[habitId] || { completions: [], streak: 0 }
      
      // Check if already completed today
      const today = new Date().toDateString()
      const alreadyCompletedToday = currentProgress.completions?.some(
        completion => new Date(completion.timestamp).toDateString() === today
      )
      
      if (alreadyCompletedToday) {
        return state
      }
      
      const newCompletion = {
        id: Date.now().toString(),
        timestamp,
        status: 'completed'
      }
      
      // Calculate new streak
      const completions = [...(currentProgress.completions || []), newCompletion]
      const sortedCompletions = completions.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      
      let streak = 1
      let currentDate = new Date(timestamp)
      
      for (let i = 1; i < sortedCompletions.length; i++) {
        const prevDate = new Date(sortedCompletions[i].timestamp)
        const diffDays = Math.floor((currentDate - prevDate) / (1000 * 60 * 60 * 24))
        
        if (diffDays === 1) {
          streak++
          currentDate = prevDate
        } else {
          break
        }
      }
      
      return {
        ...state,
        habitProgress: {
          ...state.habitProgress,
          [habitId]: {
            ...currentProgress,
            completions,
            streak,
            lastCompleted: timestamp
          }
        }
      }
    
    case 'LOAD_STATE':
      return action.payload
    
    default:
      return state
  }
}

export const HabitProvider = ({ children }) => {
  const [state, dispatch] = useReducer(habitReducer, initialState)

  // Load state from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem('habitflow-state')
    if (savedState) {
      try {
        const parsedState = JSON.parse(savedState)
        dispatch({ type: 'LOAD_STATE', payload: parsedState })
      } catch (error) {
        console.error('Error loading state:', error)
      }
    }
  }, [])

  // Save state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('habitflow-state', JSON.stringify(state))
  }, [state])

  const addHabit = (habit) => {
    dispatch({ type: 'ADD_HABIT', payload: habit })
  }

  const updateHabit = (habit) => {
    dispatch({ type: 'UPDATE_HABIT', payload: habit })
  }

  const deleteHabit = (habitId) => {
    dispatch({ type: 'DELETE_HABIT', payload: habitId })
  }

  const markHabitComplete = (habitId) => {
    dispatch({ 
      type: 'MARK_HABIT_COMPLETE', 
      payload: { 
        habitId, 
        timestamp: new Date().toISOString() 
      } 
    })
  }

  const getHabitProgress = (habitId) => {
    return state.habitProgress[habitId] || { completions: [], streak: 0 }
  }

  const getTodayCompletions = () => {
    const today = new Date().toDateString()
    const completions = []
    
    Object.entries(state.habitProgress).forEach(([habitId, progress]) => {
      const todayCompletion = progress.completions?.find(
        completion => new Date(completion.timestamp).toDateString() === today
      )
      if (todayCompletion) {
        completions.push({ habitId, ...todayCompletion })
      }
    })
    
    return completions
  }

  const value = {
    habits: state.habits,
    habitProgress: state.habitProgress,
    user: state.user,
    addHabit,
    updateHabit,
    deleteHabit,
    markHabitComplete,
    getHabitProgress,
    getTodayCompletions
  }

  return (
    <HabitContext.Provider value={value}>
      {children}
    </HabitContext.Provider>
  )
}

export const useHabit = () => {
  const context = useContext(HabitContext)
  if (!context) {
    throw new Error('useHabit must be used within a HabitProvider')
  }
  return context
}