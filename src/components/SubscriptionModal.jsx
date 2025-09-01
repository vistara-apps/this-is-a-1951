import React, { useState } from 'react'
import { X, Check, Crown, Zap, Target, TrendingUp } from 'lucide-react'
import Button from './ui/Button'

const SubscriptionModal = ({ onClose }) => {
  const [selectedPlan, setSelectedPlan] = useState('pro')

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: [
        'Up to 3 habits',
        'Basic reminders',
        'Simple progress tracking',
        'Web notifications'
      ],
      limitations: [
        'No AI personalization',
        'Limited customization',
        'No SMS notifications',
        'Basic analytics'
      ]
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$5',
      period: 'month',
      popular: true,
      features: [
        'Unlimited habits',
        'AI-powered contextual reminders',
        'Advanced progress analytics',
        'SMS & web notifications',
        'Custom reminder types',
        'Habit categories & tagging',
        'Weekly insights reports'
      ]
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '$10',
      period: 'month',
      features: [
        'All Pro features',
        'Family sharing (up to 5 members)',
        'Team collaboration tools',
        'Priority customer support',
        'Early access to new features',
        'Advanced AI coaching',
        'Export data & integrations',
        'Custom branding options'
      ]
    }
  ]

  const handleSubscribe = (planId) => {
    // In a real app, this would integrate with Stripe
    alert(`Subscribing to ${plans.find(p => p.id === planId)?.name} plan...`)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white/10 backdrop-filter backdrop-blur-xl rounded-2xl border border-white/20 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/20">
          <div className="flex items-center space-x-3">
            <Crown className="w-8 h-8 text-yellow-400" />
            <div>
              <h2 className="text-2xl font-bold text-white">Upgrade to Pro</h2>
              <p className="text-white/70">Unlock the full potential of HabitFlow AI</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Plans */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`relative rounded-xl border-2 transition-all cursor-pointer ${
                  selectedPlan === plan.id
                    ? 'border-purple-400 bg-white/15'
                    : 'border-white/20 bg-white/5 hover:bg-white/10'
                } ${plan.popular ? 'ring-2 ring-purple-400' : ''}`}
                onClick={() => setSelectedPlan(plan.id)}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="p-6">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                    <div className="mb-4">
                      <span className="text-3xl font-bold text-white">{plan.price}</span>
                      {plan.period !== 'forever' && (
                        <span className="text-white/60">/{plan.period}</span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span className="text-white/80 text-sm">{feature}</span>
                      </div>
                    ))}
                    {plan.limitations?.map((limitation, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <X className="w-4 h-4 text-red-400 flex-shrink-0" />
                        <span className="text-white/50 text-sm">{limitation}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    onClick={() => handleSubscribe(plan.id)}
                    variant={selectedPlan === plan.id ? 'primary' : 'outline'}
                    className="w-full"
                  >
                    {plan.id === 'free' ? 'Current Plan' : 'Choose Plan'}
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Feature Comparison */}
          <div className="border-t border-white/20 pt-8">
            <h3 className="text-xl font-bold text-white mb-6 text-center">Why Upgrade?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center space-y-3">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mx-auto">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-white">AI-Powered Intelligence</h4>
                <p className="text-white/70 text-sm">
                  Get contextual reminders that adapt to your daily activities and schedule
                </p>
              </div>
              <div className="text-center space-y-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mx-auto">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-white">Unlimited Habits</h4>
                <p className="text-white/70 text-sm">
                  Track as many habits as you want with advanced categorization and tagging
                </p>
              </div>
              <div className="text-center space-y-3">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-500 rounded-xl flex items-center justify-center mx-auto">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-white">Advanced Analytics</h4>
                <p className="text-white/70 text-sm">
                  Detailed insights and progress reports to optimize your habit formation
                </p>
              </div>
            </div>
          </div>

          {/* Guarantee */}
          <div className="text-center mt-8 p-6 bg-white/5 rounded-xl">
            <p className="text-white/80">
              <strong>30-day money-back guarantee</strong> • Cancel anytime • No hidden fees
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SubscriptionModal