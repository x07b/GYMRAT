import React from 'react'
import { DashboardNav, GlassCard, CircularProgress, Button } from '@/components'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { mockDashboardData, mockUser } from '@/utils/mockData'
import { Zap, TrendingUp, Droplet, Scale } from 'lucide-react'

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
  { week: 'Week 1', weight: 63 },
  { week: 'Week 2', weight: 63.5 },
  { week: 'Week 3', weight: 64 },
  { week: 'Week 4', weight: 64.2 },
  { week: 'Week 5', weight: 65 },
]

export function Dashboard() {
  return (
    <div className='min-h-screen bg-slate-900'>
      <DashboardNav />

      {/* Main Content */}
      <div className='md:ml-64 pt-20 md:pt-0 px-4 md:px-8 py-8'>
        <div className='max-w-7xl'>
          {/* Header */}
          <div className='mb-12'>
            <h1 className='text-4xl font-bold text-white mb-2'>Welcome back, {mockUser.name}! 👋</h1>
            <p className='text-slate-400'>Here's your daily progress overview</p>
          </div>

          {/* Quick Stats */}
          <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-8'>
            <GlassCard className='bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20'>
              <div className='flex items-center justify-between mb-4'>
                <h3 className='text-slate-300 font-semibold'>Daily Calories</h3>
                <Zap className='text-orange-400' size={24} />
              </div>
              <p className='text-3xl font-bold text-white'>{mockDashboardData.dailyCalories.current}</p>
              <p className='text-sm text-slate-400'>of {mockDashboardData.dailyCalories.goal} kcal</p>
              <div className='mt-4 h-1 bg-slate-700 rounded-full overflow-hidden'>
                <div
                  className='h-full bg-gradient-to-r from-orange-400 to-red-500'
                  style={{ width: `${mockDashboardData.dailyCalories.percentage}%` }}
                />
              </div>
            </GlassCard>

            <GlassCard className='bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20'>
              <div className='flex items-center justify-between mb-4'>
                <h3 className='text-slate-300 font-semibold'>Protein</h3>
                <span className='text-2xl'>💪</span>
              </div>
              <p className='text-3xl font-bold text-white'>{mockDashboardData.macros.protein.current}g</p>
              <p className='text-sm text-slate-400'>of {mockDashboardData.macros.protein.goal}g</p>
              <div className='mt-4 h-1 bg-slate-700 rounded-full overflow-hidden'>
                <div
                  className='h-full bg-green-500'
                  style={{ width: `${mockDashboardData.macros.protein.percentage}%` }}
                />
              </div>
            </GlassCard>

            <GlassCard className='bg-gradient-to-br from-blue-400/10 to-blue-500/10 border-blue-400/20'>
              <div className='flex items-center justify-between mb-4'>
                <h3 className='text-slate-300 font-semibold'>Hydration</h3>
                <Droplet className='text-blue-400' size={24} />
              </div>
              <p className='text-3xl font-bold text-white'>{mockDashboardData.hydration.current}L</p>
              <p className='text-sm text-slate-400'>of {mockDashboardData.hydration.goal}L</p>
              <div className='mt-4 h-1 bg-slate-700 rounded-full overflow-hidden'>
                <div
                  className='h-full bg-blue-400'
                  style={{ width: `${mockDashboardData.hydration.percentage}%` }}
                />
              </div>
            </GlassCard>

            <GlassCard className='bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/20'>
              <div className='flex items-center justify-between mb-4'>
                <h3 className='text-slate-300 font-semibold'>Weight</h3>
                <Scale className='text-purple-400' size={24} />
              </div>
              <p className='text-3xl font-bold text-white'>{mockDashboardData.weight.current}kg</p>
              <p className='text-sm text-green-400 flex items-center gap-1'>
                <TrendingUp size={16} />
                {mockDashboardData.weight.trend}
              </p>
              <div className='mt-4 h-1 bg-slate-700 rounded-full overflow-hidden'>
                <div className='h-full bg-purple-500' style={{ width: '100%' }} />
              </div>
            </GlassCard>
          </div>

          {/* Charts */}
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8'>
            <GlassCard className='p-6'>
              <h3 className='text-xl font-semibold text-white mb-6'>Calorie Trend</h3>
              <ResponsiveContainer width='100%' height={300}>
                <BarChart data={calorieChartData}>
                  <CartesianGrid strokeDasharray='3 3' stroke='#334155' />
                  <XAxis dataKey='day' stroke='#94a3b8' />
                  <YAxis stroke='#94a3b8' />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #475569',
                      borderRadius: '8px',
                    }}
                    labelStyle={{ color: '#fff' }}
                  />
                  <Bar dataKey='consumed' fill='#f97316' radius={[8, 8, 0, 0]} />
                  <Bar dataKey='goal' fill='#0ea5e9' radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </GlassCard>

            <GlassCard className='p-6'>
              <h3 className='text-xl font-semibold text-white mb-6'>Weight Progress</h3>
              <ResponsiveContainer width='100%' height={300}>
                <LineChart data={weightChartData}>
                  <CartesianGrid strokeDasharray='3 3' stroke='#334155' />
                  <XAxis dataKey='week' stroke='#94a3b8' />
                  <YAxis stroke='#94a3b8' domain={[62, 65.5]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #475569',
                      borderRadius: '8px',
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
                  { name: 'Carbs', current: mockDashboardData.macros.carbs.current, goal: mockDashboardData.macros.carbs.goal, color: 'from-yellow-400 to-orange-500' },
                  { name: 'Fats', current: mockDashboardData.macros.fats.current, goal: mockDashboardData.macros.fats.goal, color: 'from-pink-400 to-red-500' },
                ].map((macro, i) => (
                  <div key={i}>
                    <div className='flex justify-between items-center mb-2'>
                      <span className='text-slate-300 font-semibold'>{macro.name}</span>
                      <span className='text-white font-bold'>{macro.current}g</span>
                    </div>
                    <div className='h-2 bg-slate-700 rounded-full overflow-hidden'>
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
            <GlassCard className='p-6 bg-gradient-to-br from-blue-500/20 to-purple-500/20 border-blue-500/30'>
              <h3 className='text-xl font-semibold text-white mb-4 flex items-center gap-2'>
                🤖 AI Recommendation
              </h3>
              <p className='text-slate-300 mb-6'>
                "You're 62% of the way to your daily calorie goal. Add a high-protein snack like Greek yogurt with granola to boost protein intake."
              </p>
              <Button variant='secondary' className='w-full'>View Suggestions</Button>
            </GlassCard>

            {/* Stats */}
            <div className='space-y-6'>
              <GlassCard className='p-6 bg-gradient-to-br from-red-500/10 to-orange-500/10 border-red-500/20'>
                <h3 className='text-slate-300 font-semibold mb-2'>Workout Streak</h3>
                <p className='text-4xl font-bold text-white mb-2'>{mockDashboardData.workoutStreak}</p>
                <p className='text-sm text-slate-400'>Days consistent</p>
              </GlassCard>
              <GlassCard className='p-6 bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/20'>
                <h3 className='text-slate-300 font-semibold mb-2'>BMI</h3>
                <p className='text-4xl font-bold text-white mb-2'>{mockDashboardData.bmi.value}</p>
                <p className='text-sm text-slate-400'>{mockDashboardData.bmi.category}</p>
              </GlassCard>
            </div>
          </div>

          {/* Quick Actions */}
          <div className='mt-12 p-8 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl border border-blue-500/30'>
            <h3 className='text-xl font-semibold text-white mb-6'>Quick Actions</h3>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
              <Button variant='secondary'>Log Meal 🍽️</Button>
              <Button variant='secondary'>Log Workout 💪</Button>
              <Button variant='secondary'>Drink Water 💧</Button>
              <Button variant='secondary'>AI Chat 🤖</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
