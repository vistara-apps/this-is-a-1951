import React from 'react'
import { useHabit } from '../../context/HabitContext'
import { Check, Clock } from 'lucide-react'

const HabitCard = ({ habit, progress, isCompleted }) => {
  const { markHabitComplete } = useHabit()

  const handleComplete = () => {
    if (!isCompleted) {
      markHabitComplete(habit.id)
    }
  }

  return (
    <div className={`bg-white/5 rounded-lg p-4 border transition-all ${
      isCompleted ? 'border-green-400/50 bg-green-500/10' : 'border-white/10 hover:border-white/20'
    }`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button
            onClick={handleComplete}
            className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
              isCompleted
                ? 'bg-green-500 border-green-400'
                : 'border-white/30 hover:border-white/50'
            }`}
          >
            {isCompleted && <Check className="w-4 h-4 text-white" />}
          </button>
          <div>
            <h4 className={`font-medium ${isCompleted ? 'text-green-400' : 'text-white'}`}>
              {habit.name}
            </h4>
            <div className="flex items-center space-x-2 text-sm text-white/60">
              <Clock className="w-3 h-3" />
              <span>{habit.frequency}</span>
              {progress?.streak > 0 && (
                <>
                  <span>•</span>
                  <span>{progress.streak} day streak</span>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="text-right">
          {isCompleted ? (
            <span className="text-green-400 text-sm font-medium">✓ Done</span>
          ) : (
            <span className="text-white/40 text-sm">Pending</span>
          )}
        </div>
      </div>
    </div>
  )
}

export default HabitCard