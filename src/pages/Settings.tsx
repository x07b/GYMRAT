import React, { useState } from 'react'
import React from 'react'
import { DashboardNav, GlassCard, Button } from '@/components'
import { mockUser } from '@/utils/mockData'
import { ChevronRight, Moon, Sun, Bell, Lock, User } from 'lucide-react'

export function Settings() {
  const [darkMode, setDarkMode] = useState(true)
  const [notifications, setNotifications] = useState({
    meals: true,
    workouts: true,
    hydration: true,
    achievements: true,
  })

  return (
    <div className='min-h-screen bg-background'>
      <DashboardNav />

      {/* Main Content */}
      <div className='md:ml-64 pt-20 md:pt-0 px-4 md:px-8 py-8'>
        <div className='max-w-2xl'>
          {/* Header */}
          <div className='mb-12'>
            <h1 className='text-4xl font-bold text-white mb-2'>Settings ⚙️</h1>
            <p className='text-text-secondary'>Manage your account and preferences</p>
          </div>

          {/* Profile Section */}
          <div className='mb-8'>
            <h2 className='text-xl font-semibold text-white mb-4 flex items-center gap-2'>
              <User size={24} />
              Profile
            </h2>
            <GlassCard className='p-8'>
              <div className='flex items-center gap-6 mb-8'>
                <div className='w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-4xl'>
                  👨‍💻
                </div>
                <div>
                  <h3 className='text-white font-semibold text-lg'>{mockUser.name}</h3>
                  <p className='text-text-secondary text-sm'>{mockUser.email}</p>
                </div>
              </div>

              <div className='space-y-4'>
                <div className='grid grid-cols-2 gap-4'>
                  <div>
                    <label className='block text-text-secondary text-sm mb-2'>Age</label>
                    <input
                      type='number'
                      defaultValue={mockUser.age}
                      className='w-full px-4 py-2 bg-white/15 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
                    />
                  </div>
                  <div>
                    <label className='block text-text-secondary text-sm mb-2'>Weight (kg)</label>
                    <input
                      type='number'
                      defaultValue={mockUser.weight}
                      className='w-full px-4 py-2 bg-white/15 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
                    />
                  </div>
                  <div>
                    <label className='block text-text-secondary text-sm mb-2'>Height (cm)</label>
                    <input
                      type='number'
                      defaultValue={mockUser.height}
                      className='w-full px-4 py-2 bg-white/15 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
                    />
                  </div>
                  <div>
                    <label className='block text-text-secondary text-sm mb-2'>Target Weight (kg)</label>
                    <input
                      type='number'
                      defaultValue={mockUser.targetWeight}
                      className='w-full px-4 py-2 bg-white/15 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
                    />
                  </div>
                </div>
              </div>

              <Button className='w-full mt-6'>Save Changes</Button>
            </GlassCard>
          </div>

          {/* Goals Section */}
          <div className='mb-8'>
            <h2 className='text-xl font-semibold text-white mb-4'>🎯 Goals</h2>
            <GlassCard className='p-6 space-y-4'>
              {[
                { label: 'Daily Calories', value: '3000 kcal' },
                { label: 'Daily Protein', value: '150g' },
                { label: 'Daily Water', value: '3L' },
                { label: 'Weekly Workouts', value: '6 days' },
              ].map((goal, i) => (
                <div key={i} className='flex items-center justify-between p-4 bg-white/15/50 rounded-lg'>
                  <span className='text-text-secondary'>{goal.label}</span>
                  <span className='text-white font-semibold'>{goal.value}</span>
                </div>
              ))}
              <Button variant='secondary' className='w-full'>Edit Goals</Button>
            </GlassCard>
          </div>

          {/* Theme Section */}
          <div className='mb-8'>
            <h2 className='text-xl font-semibold text-white mb-4 flex items-center gap-2'>
              {darkMode ? <Moon size={24} /> : <Sun size={24} />}
              Theme
            </h2>
            <GlassCard className='p-6'>
              <div className='flex items-center justify-between'>
                <div>
                  <h3 className='text-white font-semibold'>Dark Mode</h3>
                  <p className='text-text-secondary text-sm'>Currently {darkMode ? 'enabled' : 'disabled'}</p>
                </div>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`relative w-14 h-8 rounded-full transition-all ${
                    darkMode
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600'
                      : 'bg-white/10'
                  }`}
                >
                  <div
                    className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${
                      darkMode ? 'right-1' : 'left-1'
                    }`}
                  />
                </button>
              </div>
            </GlassCard>
          </div>

          {/* Notifications Section */}
          <div className='mb-8'>
            <h2 className='text-xl font-semibold text-white mb-4 flex items-center gap-2'>
              <Bell size={24} />
              Notifications
            </h2>
            <GlassCard className='p-6 space-y-4'>
              {Object.entries(notifications).map(([key, value]) => (
                <div key={key} className='flex items-center justify-between p-4 bg-white/15/50 rounded-lg'>
                  <div>
                    <h3 className='text-white font-semibold capitalize'>{key} Reminders</h3>
                    <p className='text-text-secondary text-sm'>
                      Get notified to log your {key.toLowerCase()}
                    </p>
                  </div>
                  <button
                    onClick={() => setNotifications({ ...notifications, [key as keyof typeof notifications]: !value })}
                    className={`relative w-12 h-6 rounded-full transition-all ${
                      value
                        ? 'bg-gradient-to-r from-green-500 to-green-600'
                        : 'bg-slate-600'
                    }`}
                  >
                    <div
                      className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                        value ? 'right-1' : 'left-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </GlassCard>
          </div>

          {/* Security Section */}
          <div className='mb-8'>
            <h2 className='text-xl font-semibold text-white mb-4 flex items-center gap-2'>
              <Lock size={24} />
              Security
            </h2>
            <GlassCard className='p-6 space-y-3'>
              <button className='w-full flex items-center justify-between p-4 bg-white/15/50 hover:bg-white/10/50 rounded-lg transition-smooth'>
                <span className='text-text-secondary'>Change Password</span>
                <ChevronRight size={20} className='text-slate-500' />
              </button>
              <button className='w-full flex items-center justify-between p-4 bg-white/15/50 hover:bg-white/10/50 rounded-lg transition-smooth'>
                <span className='text-text-secondary'>Two-Factor Authentication</span>
                <ChevronRight size={20} className='text-slate-500' />
              </button>
              <button className='w-full flex items-center justify-between p-4 bg-white/15/50 hover:bg-white/10/50 rounded-lg transition-smooth'>
                <span className='text-text-secondary'>Active Sessions</span>
                <ChevronRight size={20} className='text-slate-500' />
              </button>
            </GlassCard>
          </div>

          {/* Subscription Section */}
          <div className='mb-8'>
            <h2 className='text-xl font-semibold text-white mb-4'>💳 Subscription</h2>
            <GlassCard className='p-6 bg-gradient-to-br from-purple-500/10 to-blue-500/10 border-purple-500/30'>
              <div className='mb-6'>
                <h3 className='text-white font-semibold text-lg mb-2'>Pro Plan</h3>
                <p className='text-text-secondary mb-4'>You're on the Pro plan with all premium features.</p>
                <div className='space-y-2 mb-6'>
                  <p className='text-text-secondary text-sm'>Next billing: February 19, 2024</p>
                  <p className='text-text-secondary text-sm'>Amount: $9.99/month</p>
                </div>
              </div>
              <div className='flex gap-4'>
                <Button variant='secondary'>Manage Subscription</Button>
                <Button variant='outline'>Upgrade to Lifetime</Button>
              </div>
            </GlassCard>
          </div>

          {/* Danger Zone */}
          <div>
            <h2 className='text-xl font-semibold text-white mb-4'>⚠️ Danger Zone</h2>
            <GlassCard className='p-6 border-red-500/30 bg-red-500/5'>
              <button className='w-full text-center py-3 text-red-400 hover:text-red-300 font-semibold hover:bg-red-500/10 rounded-lg transition-smooth'>
                Delete Account Permanently
              </button>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  )
}
