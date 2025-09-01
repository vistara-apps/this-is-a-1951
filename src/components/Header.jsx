import React from 'react'
import { Brain, Bell, Target, TrendingUp, Crown, Menu } from 'lucide-react'

const Header = ({ activeView, setActiveView, onSubscriptionClick }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Target },
    { id: 'habits', label: 'Habits', icon: Bell },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
  ]

  return (
    <header className="glass-card border-b border-white/20">
      <div className="container mx-auto px-4 py-4 max-w-6xl">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white">HabitFlow AI</h1>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = activeView === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                    isActive 
                      ? 'bg-white/20 text-white' 
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium">{item.label}</span>
                </button>
              )
            })}
          </nav>

          {/* Subscription Button */}
          <button
            onClick={onSubscriptionClick}
            className="flex items-center space-x-2 bg-gradient-to-r from-yellow-400 to-orange-400 text-black px-4 py-2 rounded-lg font-medium hover:from-yellow-300 hover:to-orange-300 transition-all"
          >
            <Crown className="w-4 h-4" />
            <span>Upgrade</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header