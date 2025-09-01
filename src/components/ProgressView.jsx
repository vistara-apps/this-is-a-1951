import React, { useState } from 'react'
import { useHabit } from '../context/HabitContext'
import Card from './ui/Card'
import ProgressChart from './ui/ProgressChart'
import { Calendar, TrendingUp, Target, Award, ChevronLeft, ChevronRight } from 'lucide-react'
import { format, startOfWeek, addDays, subWeeks, addWeeks, isSameDay } from 'date-fns'

const ProgressView = () => {
  const { habits, habitProgress, getTodayCompletions } = useHabit()
  const [selectedWeek, setSelectedWeek] = useState(new Date())

  const activeHabits = habits.filter(h => h.isActive)
  const weekStart = startOfWeek(selectedWeek, { weekStartsOn: 1 })
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))

  const getCompletionForDay = (habitId, date) => {
    const progress = habitProgress[habitId]
    if (!progress || !progress.completions) return false
    
    return progress.completions.some(completion => 
      isSameDay(new Date(completion.timestamp), date)
    )
  }

  const getWeeklyStats = () => {
    const totalPossible = activeHabits.length * 7
    let totalCompleted = 0

    activeHabits.forEach(habit => {
      weekDays.forEach(day => {
        if (getCompletionForDay(habit.id, day)) {
          totalCompleted++
        }
      })
    })

    return {
      completionRate: totalPossible > 0 ? Math.round((totalCompleted / totalPossible) * 100) : 0,
      totalCompleted,
      totalPossible
    }
  }

  const weeklyStats = getWeeklyStats()

  const navigateWeek = (direction) => {
    if (direction === 'prev') {
      setSelectedWeek(subWeeks(selectedWeek, 1))
    } else {
      setSelectedWeek(addWeeks(selectedWeek, 1))
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-white">Progress Tracking</h2>
        <p className="text-white/70">Monitor your habit consistency and growth</p>
      </div>

      {/* Weekly Overview */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white">Weekly Overview</h3>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigateWeek('prev')}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>
            <span className="text-white font-medium">
              {format(weekStart, 'MMM d')} - {format(addDays(weekStart, 6), 'MMM d, yyyy')}
            </span>
            <button
              onClick={() => navigateWeek('next')}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/5 rounded-lg p-4 text-center">
            <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">{weeklyStats.completionRate}%</div>
            <div className="text-white/60 text-sm">Completion Rate</div>
          </div>
          <div className="bg-white/5 rounded-lg p-4 text-center">
            <Target className="w-8 h-8 text-blue-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">{weeklyStats.totalCompleted}</div>
            <div className="text-white/60 text-sm">Habits Completed</div>
          </div>
          <div className="bg-white/5 rounded-lg p-4 text-center">
            <Award className="w-8 h-8 text-purple-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">{activeHabits.length}</div>
            <div className="text-white/60 text-sm">Active Habits</div>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="space-y-4">
          {/* Days Header */}
          <div className="grid grid-cols-8 gap-2">
            <div className="text-white/60 text-sm font-medium p-2">Habit</div>
            {weekDays.map((day, index) => (
              <div key={index} className="text-white/60 text-sm font-medium p-2 text-center">
                <div>{format(day, 'EEE')}</div>
                <div>{format(day, 'd')}</div>
              </div>
            ))}
          </div>

          {/* Habit Rows */}
          {activeHabits.map((habit) => (
            <div key={habit.id} className="grid grid-cols-8 gap-2 items-center">
              <div className="text-white text-sm p-2 truncate">{habit.name}</div>
              {weekDays.map((day, dayIndex) => {
                const isCompleted = getCompletionForDay(habit.id, day)
                const isToday = isSameDay(day, new Date())
                return (
                  <div
                    key={dayIndex}
                    className={`w-10 h-10 rounded-lg border-2 flex items-center justify-center transition-all ${
                      isCompleted
                        ? 'bg-green-500 border-green-400'
                        : isToday
                        ? 'border-white/40 bg-white/10'
                        : 'border-white/20 bg-white/5'
                    }`}
                  >
                    {isCompleted && (
                      <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </Card>

      {/* Charts and Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Progress Chart */}
        <Card className="p-6">
          <h3 className="text-xl font-bold text-white mb-4">Weekly Trends</h3>
          <ProgressChart />
        </Card>

        {/* Individual Habit Stats */}
        <Card className="p-6">
          <h3 className="text-xl font-bold text-white mb-4">Habit Performance</h3>
          <div className="space-y-4">
            {activeHabits.map((habit) => {
              const progress = habitProgress[habit.id] || { streak: 0, completions: [] }
              const weekCompletions = weekDays.filter(day => 
                getCompletionForDay(habit.id, day)
              ).length
              const weekPercentage = Math.round((weekCompletions / 7) * 100)

              return (
                <div key={habit.id} className="bg-white/5 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-medium">{habit.name}</span>
                    <span className="text-white/60 text-sm">{weekPercentage}%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all"
                      style={{ width: `${weekPercentage}%` }}
                    ></div>
                  </div>
                  <div className="flex items-center justify-between mt-2 text-sm text-white/60">
                    <span>{weekCompletions}/7 days</span>
                    <span>{progress.streak} day streak</span>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>
      </div>

      {/* Achievements */}
      <Card className="p-6">
        <h3 className="text-xl font-bold text-white mb-4">Recent Achievements</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-lg p-4 border border-yellow-500/30">
            <div className="text-2xl mb-2">🏆</div>
            <div className="text-white font-medium">Week Warrior</div>
            <div className="text-white/60 text-sm">Completed 80% of habits this week</div>
          </div>
          <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg p-4 border border-purple-500/30">
            <div className="text-2xl mb-2">🔥</div>
            <div className="text-white font-medium">Streak Master</div>
            <div className="text-white/60 text-sm">7-day streak on morning routine</div>
          </div>
          <div className="bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-lg p-4 border border-green-500/30">
            <div className="text-2xl mb-2">⭐</div>
            <div className="text-white font-medium">Consistency King</div>
            <div className="text-white/60 text-sm">Perfect week last week</div>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default ProgressView