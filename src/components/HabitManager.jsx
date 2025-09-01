import React, { useState } from 'react'
import { useHabit } from '../context/HabitContext'
import { Plus, Edit, Trash2, Bell, Repeat } from 'lucide-react'
import Button from './ui/Button'
import Card from './ui/Card'
import InputWithLabel from './ui/InputWithLabel'

const HabitManager = () => {
  const { habits, addHabit, updateHabit, deleteHabit } = useHabit()
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingHabit, setEditingHabit] = useState(null)

  const [formData, setFormData] = useState({
    name: '',
    frequency: 'daily',
    reminderType: 'simple',
    category: 'health',
    time: '09:00'
  })

  const categories = [
    { value: 'health', label: 'Health & Fitness', emoji: '💪' },
    { value: 'mindfulness', label: 'Mindfulness', emoji: '🧘' },
    { value: 'productivity', label: 'Productivity', emoji: '⚡' },
    { value: 'learning', label: 'Learning', emoji: '📚' },
    { value: 'social', label: 'Social', emoji: '👥' },
    { value: 'creative', label: 'Creative', emoji: '🎨' },
  ]

  const frequencies = [
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'weekdays', label: 'Weekdays' },
    { value: 'weekends', label: 'Weekends' },
  ]

  const reminderTypes = [
    { value: 'simple', label: 'Simple Reminder' },
    { value: 'motivational', label: 'Motivational Message' },
    { value: 'contextual', label: 'AI Contextual' },
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim()) return

    const habitData = {
      ...formData,
      id: editingHabit?.id || Date.now().toString(),
      userId: 'user1',
      isActive: true,
      createdAt: editingHabit?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    if (editingHabit) {
      updateHabit(habitData)
      setEditingHabit(null)
    } else {
      addHabit(habitData)
    }

    setFormData({
      name: '',
      frequency: 'daily',
      reminderType: 'simple',
      category: 'health',
      time: '09:00'
    })
    setShowAddForm(false)
  }

  const handleEdit = (habit) => {
    setFormData({
      name: habit.name,
      frequency: habit.frequency,
      reminderType: habit.reminderType,
      category: habit.category || 'health',
      time: habit.time || '09:00'
    })
    setEditingHabit(habit)
    setShowAddForm(true)
  }

  const handleCancel = () => {
    setShowAddForm(false)
    setEditingHabit(null)
    setFormData({
      name: '',
      frequency: 'daily',
      reminderType: 'simple',
      category: 'health',
      time: '09:00'
    })
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white">Habit Manager</h2>
          <p className="text-white/70 mt-2">Create and customize your habits</p>
        </div>
        <Button
          onClick={() => setShowAddForm(true)}
          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Habit
        </Button>
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <Card className="p-6">
          <h3 className="text-xl font-bold text-white mb-6">
            {editingHabit ? 'Edit Habit' : 'Create New Habit'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputWithLabel
                label="Habit Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Drink 8 glasses of water"
                required
              />
              
              <div>
                <label className="block text-sm font-medium text-white mb-2">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  {categories.map((cat) => (
                    <option key={cat.value} value={cat.value} className="bg-gray-800">
                      {cat.emoji} {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">Frequency</label>
                <select
                  value={formData.frequency}
                  onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  {frequencies.map((freq) => (
                    <option key={freq.value} value={freq.value} className="bg-gray-800">
                      {freq.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">Reminder Type</label>
                <select
                  value={formData.reminderType}
                  onChange={(e) => setFormData({ ...formData, reminderType: e.target.value })}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  {reminderTypes.map((type) => (
                    <option key={type.value} value={type.value} className="bg-gray-800">
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <InputWithLabel
                label="Preferred Time"
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              />
            </div>

            <div className="flex space-x-4">
              <Button type="submit">
                {editingHabit ? 'Update Habit' : 'Create Habit'}
              </Button>
              <Button variant="outline" onClick={handleCancel}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Habits List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {habits.map((habit) => {
          const category = categories.find(c => c.value === habit.category) || categories[0]
          return (
            <Card key={habit.id} className="p-6 hover:bg-white/15 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{category.emoji}</span>
                  <div>
                    <h3 className="font-semibold text-white">{habit.name}</h3>
                    <p className="text-sm text-white/60">{category.label}</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(habit)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    <Edit className="w-4 h-4 text-white/60" />
                  </button>
                  <button
                    onClick={() => deleteHabit(habit.id)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </button>
                </div>
              </div>

              <div className="space-y-3 text-sm text-white/70">
                <div className="flex items-center space-x-2">
                  <Repeat className="w-4 h-4" />
                  <span>{frequencies.find(f => f.value === habit.frequency)?.label}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Bell className="w-4 h-4" />
                  <span>{reminderTypes.find(r => r.value === habit.reminderType)?.label}</span>
                </div>
                {habit.time && (
                  <div className="flex items-center space-x-2">
                    <span>🕐</span>
                    <span>{habit.time}</span>
                  </div>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-white/10">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/60">Status</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    habit.isActive 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-gray-500/20 text-gray-400'
                  }`}>
                    {habit.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {habits.length === 0 && (
        <Card className="p-12 text-center">
          <div className="space-y-4">
            <div className="text-6xl">🎯</div>
            <h3 className="text-xl font-semibold text-white">No habits yet</h3>
            <p className="text-white/60">Create your first habit to start building a better routine</p>
            <Button
              onClick={() => setShowAddForm(true)}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Habit
            </Button>
          </div>
        </Card>
      )}
    </div>
  )
}

export default HabitManager