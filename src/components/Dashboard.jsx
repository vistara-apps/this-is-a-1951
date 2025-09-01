import React from 'react'
import { useHabit } from '../context/HabitContext'
import { useNotification } from '../context/NotificationContext'
import StatsCard from './ui/StatsCard'
import HabitCard from './ui/HabitCard'
import ProgressChart from './ui/ProgressChart'
import { Target, Zap, TrendingUp, CheckCircle } from 'lucide-react'

const Dashboard = () => {
  const { habits, getHabitProgress, getTodayCompletions } = useHabit()
  const { notifications } = useNotification()

  const activeHabits = habits.filter(h => h.isActive)
  const todayCompletions = getTodayCompletions()
  const totalStreak = activeHabits.reduce((sum, habit) => sum + (getHabitProgress(habit.id).streak || 0), 0)
  const completionRate = activeHabits.length > 0 ? Math.round((todayCompletions.length / activeHabits.length) * 100) : 0

  const recentHabits = activeHabits.slice(0, 3)

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold text-white">Good morning! 👋</h2>
        <p className="text-white/70 text-lg">Ready to build some amazing habits today?</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          icon={Target}
          title="Active Habits"
          value={activeHabits.length}
          subtitle="habits tracked"
          color="text-blue-400"
        />
        <StatsCard
          icon={CheckCircle}
          title="Today's Progress"
          value={`${completionRate}%`}
          subtitle="completion rate"
          color="text-green-400"
        />
        <StatsCard
          icon={Zap}
          title="Total Streak"
          value={totalStreak}
          subtitle="days combined"
          color="text-yellow-400"
        />
        <StatsCard
          icon={TrendingUp}
          title="This Week"
          value="85%"
          subtitle="avg completion"
          color="text-purple-400"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Today's Habits */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-lg p-6">
            <h3 className="text-xl font-bold text-white mb-4">Today's Habits</h3>
            <div className="space-y-4">
              {activeHabits.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-white/60">No habits yet. Create your first habit to get started!</p>
                </div>
              ) : (
                activeHabits.map((habit) => (
                  <HabitCard
                    key={habit.id}
                    habit={habit}
                    progress={getHabitProgress(habit.id)}
                    isCompleted={todayCompletions.some(c => c.habitId === habit.id)}
                  />
                ))
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Progress Chart */}
          <div className="glass-card rounded-lg p-6">
            <h3 className="text-lg font-bold text-white mb-4">Weekly Progress</h3>
            <ProgressChart />
          </div>

          {/* AI Insights */}
          <div className="glass-card rounded-lg p-6">
            <h3 className="text-lg font-bold text-white mb-4">AI Insights</h3>
            <div className="space-y-3">
              <div className="bg-white/5 rounded-lg p-3">
                <p className="text-white/80 text-sm">
                  🌟 You're doing great with morning habits! Consider adding an evening routine.
                </p>
              </div>
              <div className="bg-white/5 rounded-lg p-3">
                <p className="text-white/80 text-sm">
                  💡 Your best completion time is around 9 AM. Schedule important habits then.
                </p>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="glass-card rounded-lg p-6">
            <h3 className="text-lg font-bold text-white mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {notifications.slice(0, 3).map((notification, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <p className="text-white/70 text-sm">{notification.message}</p>
                </div>
              ))}
              {notifications.length === 0 && (
                <p className="text-white/50 text-sm">No recent activity</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard