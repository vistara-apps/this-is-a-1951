import React, { useState, useEffect } from 'react'
import { Brain, Bell, Target, TrendingUp, Plus, Settings, User, Crown } from 'lucide-react'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import HabitManager from './components/HabitManager'
import ProgressView from './components/ProgressView'
import SubscriptionModal from './components/SubscriptionModal'
import { HabitProvider } from './context/HabitContext'
import { NotificationProvider } from './context/NotificationContext'

function App() {
  const [activeView, setActiveView] = useState('dashboard')
  const [showSubscription, setShowSubscription] = useState(false)

  return (
    <HabitProvider>
      <NotificationProvider>
        <div className="min-h-screen gradient-bg">
          <Header 
            activeView={activeView}
            setActiveView={setActiveView}
            onSubscriptionClick={() => setShowSubscription(true)}
          />
          
          <main className="container mx-auto px-4 py-8 max-w-6xl">
            {activeView === 'dashboard' && <Dashboard />}
            {activeView === 'habits' && <HabitManager />}
            {activeView === 'progress' && <ProgressView />}
          </main>

          {showSubscription && (
            <SubscriptionModal onClose={() => setShowSubscription(false)} />
          )}
        </div>
      </NotificationProvider>
    </HabitProvider>
  )
}

export default App