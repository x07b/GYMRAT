import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DashboardNav, GlassCard, Button } from '@/components'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { mockDashboardData } from '@/utils/mockData'
import { Zap, TrendingUp, Droplet, Scale, LogOut } from 'lucide-react'

const calorieChartData = [
  { day: 'Mon', consumed: 2800, goal: 3000 },
  { day: 'Tue', consumed: 2950, goal: 3000 },
  { day: 'Wed', consumed: 2700, goal: 3000 },
  { day: 'Thu', consumed: 3100, goal: 3000 },
  { day: 'Fri', consumed: 2850, goal: 3000 },
  { day: 'Sat', consumed: 3200, goal: 3000 },
  { day: 'Sun', consumed: 1850, goal: 3000 },
]

const weightChartData = [
  { week: 'Week 1', weight: 50 },
  { week: 'Week 2', weight: 50.5 },
  { week: 'Week 3', weight: 51 },
  { week: 'Week 4', weight: 51.8 },
  { week: 'Week 5', weight: 52.5 },
]

export function Dashboard() {
  const navigate = useNavigate()
  const [showLogout, setShowLogout] = useState(false)

  const handleLogout = () => {
    localStorage.removeItem('gainai_auth')
    navigate('/login')
  }

  return (
    <div className='min-h-screen bg-background'>
      <DashboardNav onLogout={handleLogout} />

      {/* Main Content */}
      <div className='md:ml-64 pt-20 md:pt-0 px-4 md:px-8 py-8'>
        <div className='max-w-7xl'>
          {/* Header */}
          <div className='mb-12'>
            <h1 className='text-4xl font-bold text-white mb-2'>Good afternoon, Mahmoud. 👋</h1>
            <p className='text-text-secondary'>Let's build your best physique.</p>
          </div>

          {/* Quick Stats */}
          <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-8'>
            <GlassCard className='bg-gradient-to-br from-orange-500/10 to-orange-600/10 border-orange-500/20'>
              <div className='flex items-center justify-between mb-4'>
                <h3 className='text-text-secondary font-semibold'>Daily Calories</h3>
                <Zap className='text-orange-500' size={24} />
              </div>
              <p className='text-3xl font-bold text-white'>{mockDashboardData.dailyCalories.current}</p>
              <p className='text-sm text-text-secondary'>of {mockDashboardData.dailyCalories.goal} kcal</p>
              <div className='mt-4 h-1 bg-white/10 rounded-full overflow-hidden'>
                <div
                  className='h-full bg-gradient-to-r from-orange-400 to-orange-600'
                  style={{ width: `${mockDashboardData.dailyCalories.percentage}%` }}
                />
              </div>
            </GlassCard>

            <GlassCard className='bg-gradient-to-br from-orange-500/10 to-orange-600/10 border-orange-500/20'>
              <div className='flex items-center justify-between mb-4'>
                <h3 className='text-text-secondary font-semibold'>Protein</h3>
                <span className='text-2xl'>💪</span>
              </div>
              <p className='text-3xl font-bold text-white'>{mockDashboardData.macros.protein.current}g</p>
              <p className='text-sm text-text-secondary'>of {mockDashboardData.macros.protein.goal}g</p>
              <div className='mt-4 h-1 bg-white/10 rounded-full overflow-hidden'>
                <div
                  className='h-full bg-orange-500'
                  style={{ width: `${mockDashboardData.macros.protein.percentage}%` }}
                />
              </div>
            </GlassCard>

            <GlassCard className='bg-gradient-to-br from-cyan-500/10 to-cyan-600/10 border-cyan-500/20'>
              <div className='flex items-center justify-between mb-4'>
                <h3 className='text-text-secondary font-semibold'>Hydration</h3>
                <Droplet className='text-cyan-400' size={24} />
              </div>
              <p className='text-3xl font-bold text-white'>{mockDashboardData.hydration.current}L</p>
              <p className='text-sm text-text-secondary'>of {mockDashboardData.hydration.goal}L</p>
              <div className='mt-4 h-1 bg-white/10 rounded-full overflow-hidden'>
                <div
                  className='h-full bg-cyan-400'
                  style={{ width: `${mockDashboardData.hydration.percentage}%` }}
                />
              </div>
            </GlassCard>

            <GlassCard className='bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/20'>
              <div className='flex items-center justify-between mb-4'>
                <h3 className='text-text-secondary font-semibold'>Weight</h3>
                <Scale className='text-purple-400' size={24} />
              </div>
              <p className='text-3xl font-bold text-white'>52.5kg</p>
              <p className='text-sm text-emerald-400 flex items-center gap-1'>
                <TrendingUp size={16} />
                +2.5kg
              </p>
              <div className='mt-4 h-1 bg-white/10 rounded-full overflow-hidden'>
                <div className='h-full bg-purple-500' style={{ width: '100%' }} />
              </div>
            </GlassCard>
          </div>

          {/* Charts */}
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8'>
            <GlassCard className='p-6'>
              <h3 className='text-xl font-semibold text-white mb-6'>Calorie Intake</h3>
              <ResponsiveContainer width='100%' height={300}>
                <BarChart data={calorieChartData}>
                  <CartesianGrid strokeDasharray='3 3' stroke='#ffffff15' />
                  <XAxis dataKey='day' stroke='#a1a1aa' />
                  <YAxis stroke='#a1a1aa' />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff12',
                      border: '1px solid #ffffff1a',
                      borderRadius: '12px',
                      backdropFilter: 'blur(10px)',
                    }}
                    labelStyle={{ color: '#fff' }}
                  />
                  <Bar dataKey='consumed' fill='#FF7A00' radius={[8, 8, 0, 0]} />
                  <Bar dataKey='goal' fill='#3B82F6' radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </GlassCard>

            <GlassCard className='p-6'>
              <h3 className='text-xl font-semibold text-white mb-6'>Weight Progress</h3>
              <ResponsiveContainer width='100%' height={300}>
                <LineChart data={weightChartData}>
                  <CartesianGrid strokeDasharray='3 3' stroke='#ffffff15' />
                  <XAxis dataKey='week' stroke='#a1a1aa' />
                  <YAxis stroke='#a1a1aa' domain={[49, 53.5]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff12',
                      border: '1px solid #ffffff1a',
                      borderRadius: '12px',
                      backdropFilter: 'blur(10px)',
                    }}
                    labelStyle={{ color: '#fff' }}
                  />
                  <Line
                    type='monotone'
                    dataKey='weight'
                    stroke='#a855f7'
                    dot={{ fill: '#a855f7', r: 5 }}
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </GlassCard>
          </div>

          {/* Macros & Insights */}
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
            {/* Macros */}
            <GlassCard className='p-6'>
              <h3 className='text-xl font-semibold text-white mb-6'>Today's Macros</h3>
              <div className='space-y-6'>
                {[
                  { name: 'Carbs', current: mockDashboardData.macros.carbs.current, goal: mockDashboardData.macros.carbs.goal, color: 'from-blue-400 to-blue-600' },
                  { name: 'Fats', current: mockDashboardData.macros.fats.current, goal: mockDashboardData.macros.fats.goal, color: 'from-purple-400 to-purple-600' },
                ].map((macro, i) => (
                  <div key={i}>
                    <div className='flex justify-between items-center mb-2'>
                      <span className='text-text-secondary font-semibold'>{macro.name}</span>
                      <span className='text-white font-bold'>{macro.current}g</span>
                    </div>
                    <div className='h-2 bg-white/10 rounded-full overflow-hidden'>
                      <div
                        className={`h-full bg-gradient-to-r ${macro.color}`}
                        style={{ width: `${(macro.current / macro.goal) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* AI Recommendation */}
            <GlassCard className='p-6 bg-gradient-to-br from-blue-500/15 to-purple-500/15 border-blue-500/20'>
              <h3 className='text-xl font-semibold text-white mb-4 flex items-center gap-2'>
                🤖 AI Insight
              </h3>
              <p className='text-text-secondary mb-6 text-sm leading-relaxed'>
                "You're 62% toward your 3000 calorie goal. Try a high-protein shake with banana and oats to hit your macros."
              </p>
              <Button className='w-full bg-blue-600 hover:bg-blue-700 text-white'>Get Suggestions</Button>
            </GlassCard>

            {/* Stats */}
            <div className='space-y-6'>
              <GlassCard className='p-6 bg-gradient-to-br from-orange-500/10 to-orange-600/10 border-orange-500/20'>
                <h3 className='text-text-secondary font-semibold mb-2'>Workout Streak</h3>
                <p className='text-4xl font-bold text-white mb-2'>12</p>
                <p className='text-sm text-text-secondary'>Days consistent</p>
              </GlassCard>
              <GlassCard className='p-6 bg-gradient-to-br from-emerald-500/10 to-emerald-600/10 border-emerald-500/20'>
                <h3 className='text-text-secondary font-semibold mb-2'>Progress</h3>
                <p className='text-4xl font-bold text-white mb-2'>+2.5kg</p>
                <p className='text-sm text-text-secondary'>Since start</p>
              </GlassCard>
            </div>
          </div>

          {/* Quick Actions */}
          <div className='mt-12 p-8 bg-gradient-to-r from-blue-600/15 to-purple-600/15 rounded-32 border border-blue-500/20'>
            <h3 className='text-xl font-semibold text-white mb-6'>Quick Actions</h3>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
              <Button className='bg-white/10 hover:bg-white/20 border border-white/10 text-white'>Log Meal 🍽️</Button>
              <Button className='bg-white/10 hover:bg-white/20 border border-white/10 text-white'>Log Workout 💪</Button>
              <Button className='bg-white/10 hover:bg-white/20 border border-white/10 text-white'>Drink Water 💧</Button>
              <Button className='bg-white/10 hover:bg-white/20 border border-white/10 text-white'>AI Chat 🤖</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
