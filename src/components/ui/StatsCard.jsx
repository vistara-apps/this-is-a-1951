import React from 'react'

const StatsCard = ({ icon: Icon, title, value, subtitle, color = 'text-purple-400' }) => {
  return (
    <div className="glass-card rounded-lg p-6">
      <div className="flex items-center space-x-4">
        <div className={`p-3 rounded-xl bg-white/10 ${color}`}>
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <div className="text-2xl font-bold text-white">{value}</div>
          <div className="text-sm text-white/60">{title}</div>
          <div className="text-xs text-white/40">{subtitle}</div>
        </div>
      </div>
    </div>
  )
}

export default StatsCard