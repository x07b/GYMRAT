import React, { useState } from 'react'
import React from 'react'
import { DashboardNav, GlassCard, Button } from '@/components'
import { TrendingUp, Camera } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const weightData = [
  { week: '1', weight: 63, date: 'Jan 1' },
  { week: '2', weight: 63.5, date: 'Jan 8' },
  { week: '3', weight: 64, date: 'Jan 15' },
  { week: '4', weight: 64.2, date: 'Jan 22' },
  { week: '5', weight: 65, date: 'Jan 29' },
  { week: '6', weight: 65.3, date: 'Feb 5' },
  { week: '7', weight: 65.8, date: 'Feb 12' },
  { week: '8', weight: 66.5, date: 'Feb 19' },
]

const measurements = [
  { name: 'Chest', value: 102, unit: 'cm', change: '+3' },
  { name: 'Arms', value: 32, unit: 'cm', change: '+2' },
  { name: 'Waist', value: 82, unit: 'cm', change: '-1' },
  { name: 'Thighs', value: 58, unit: 'cm', change: '+4' },
]

export function Progress() {
  const [selectedTab, setSelectedTab] = useState('weight')

  return (
    <div className='min-h-screen bg-background'>
      <DashboardNav />

      {/* Main Content */}
      <div className='md:ml-64 pt-20 md:pt-0 px-4 md:px-8 py-8'>
        <div className='max-w-7xl'>
          {/* Header */}
          <div className='flex items-center justify-between mb-12'>
            <div>
              <h1 className='text-4xl font-bold text-white mb-2'>Progress Tracking 📈</h1>
              <p className='text-text-secondary'>Monitor your transformation journey</p>
            </div>
            <Button className='flex items-center gap-2'>
              <Camera size={20} />
              Add Photo
            </Button>
          </div>

          {/* Quick Stats */}
          <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-12'>
            <GlassCard className='p-6'>
              <h3 className='text-text-secondary font-semibold text-sm mb-2'>Total Weight Gained</h3>
              <p className='text-4xl font-bold text-green-400'>3.5kg</p>
              <p className='text-xs text-text-secondary mt-2'>Since Jan 1, 2024</p>
            </GlassCard>
            <GlassCard className='p-6'>
              <h3 className='text-text-secondary font-semibold text-sm mb-2'>Muscle Gain Est.</h3>
              <p className='text-4xl font-bold text-blue-400'>3.1kg</p>
              <p className='text-xs text-text-secondary mt-2'>Based on measurements</p>
            </GlassCard>
            <GlassCard className='p-6'>
              <h3 className='text-text-secondary font-semibold text-sm mb-2'>Body Fat %</h3>
              <p className='text-4xl font-bold text-orange-400'>12.3%</p>
              <p className='text-xs text-text-secondary mt-2'>Estimated change</p>
            </GlassCard>
            <GlassCard className='p-6'>
              <h3 className='text-text-secondary font-semibold text-sm mb-2'>Progress Days</h3>
              <p className='text-4xl font-bold text-purple-400'>50</p>
              <p className='text-xs text-text-secondary mt-2'>Consistent tracking</p>
            </GlassCard>
          </div>

          {/* Tabs */}
          <div className='flex gap-4 mb-8 border-b border-white/10'>
            {['weight', 'measurements', 'photos'].map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`pb-4 font-semibold transition-smooth capitalize ${
                  selectedTab === tab
                    ? 'text-white border-b-2 border-blue-500'
                    : 'text-text-secondary hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Weight Chart */}
          {selectedTab === 'weight' && (
            <GlassCard className='p-8 mb-12'>
              <h3 className='text-xl font-semibold text-white mb-6 flex items-center gap-2'>
                <TrendingUp size={24} className='text-green-400' />
                Weight Progress
              </h3>
              <ResponsiveContainer width='100%' height={400}>
                <LineChart data={weightData}>
                  <CartesianGrid strokeDasharray='3 3' stroke='#334155' />
                  <XAxis dataKey='date' stroke='#94a3b8' />
                  <YAxis stroke='#94a3b8' domain={[62, 67]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #475569',
                      borderRadius: '8px',
                    }}
                    labelStyle={{ color: '#fff' }}
                    formatter={(value) => `${value}kg`}
                  />
                  <Line
                    type='monotone'
                    dataKey='weight'
                    stroke='#22C55E'
                    dot={{ fill: '#22C55E', r: 6 }}
                    strokeWidth={3}
                    name='Weight'
                  />
                </LineChart>
              </ResponsiveContainer>
            </GlassCard>
          )}

          {/* Measurements */}
          {selectedTab === 'measurements' && (
            <div className='mb-12'>
              <h3 className='text-xl font-semibold text-white mb-6'>Body Measurements</h3>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                {measurements.map((measurement, i) => (
                  <GlassCard key={i} className='p-6'>
                    <div className='flex items-center justify-between mb-4'>
                      <h4 className='text-white font-semibold text-lg'>{measurement.name}</h4>
                      <span className={`text-2xl font-bold ${measurement.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                        {measurement.change}
                      </span>
                    </div>
                    <p className='text-3xl font-bold text-blue-400 mb-2'>
                      {measurement.value}
                      <span className='text-sm text-text-secondary ml-2'>{measurement.unit}</span>
                    </p>
                    <div className='h-2 bg-white/10 rounded-full overflow-hidden'>
                      <div className='h-full bg-gradient-to-r from-blue-500 to-purple-600' style={{ width: '75%' }} />
                    </div>
                  </GlassCard>
                ))}
              </div>
            </div>
          )}

          {/* Progress Photos */}
          {selectedTab === 'photos' && (
            <div className='mb-12'>
              <h3 className='text-xl font-semibold text-white mb-6'>Progress Photos</h3>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                {[
                  { id: '1', date: 'Feb 19, 2024', before: '63kg', after: '66.5kg' },
                  { id: '2', date: 'Jan 1, 2024', before: 'Start', after: '63kg' },
                ].map((photo) => (
                  <GlassCard key={photo.id} className='p-6'>
                    <div className='grid grid-cols-2 gap-4 mb-4'>
                      <div>
                        <p className='text-text-secondary text-xs mb-2'>Before</p>
                        <div className='aspect-video bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg flex items-center justify-center text-4xl'>
                          📸
                        </div>
                        <p className='text-text-secondary text-sm mt-2'>{photo.before}</p>
                      </div>
                      <div>
                        <p className='text-text-secondary text-xs mb-2'>After</p>
                        <div className='aspect-video bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg flex items-center justify-center text-4xl'>
                          📸
                        </div>
                        <p className='text-text-secondary text-sm mt-2'>{photo.after}</p>
                      </div>
                    </div>
                    <p className='text-white font-semibold'>{photo.date}</p>
                  </GlassCard>
                ))}
              </div>
              <GlassCard className='p-12 text-center'>
                <Camera size={48} className='mx-auto text-text-secondary mb-4' />
                <p className='text-text-secondary mb-4'>Upload progress photos to track your transformation</p>
                <Button>Upload Photos</Button>
              </GlassCard>
            </div>
          )}

          {/* Weekly Summary */}
          <GlassCard className='p-8'>
            <h3 className='text-xl font-semibold text-white mb-6'>Weekly Summary</h3>
            <div className='space-y-4'>
              {[
                { week: 'Week 8', avgCalories: 2950, workouts: 6, waterIntake: 2.8, status: '✓ Great Week!' },
                { week: 'Week 7', avgCalories: 2890, workouts: 6, waterIntake: 2.5, status: '✓ Good Week' },
              ].map((week, i) => (
                <div key={i} className='grid grid-cols-1 md:grid-cols-5 gap-4 p-4 rounded-lg bg-white/15/50'>
                  <div>
                    <p className='text-text-secondary text-xs'>Week</p>
                    <p className='text-white font-semibold'>{week.week}</p>
                  </div>
                  <div>
                    <p className='text-text-secondary text-xs'>Avg Calories</p>
                    <p className='text-white font-semibold'>{week.avgCalories} kcal</p>
                  </div>
                  <div>
                    <p className='text-text-secondary text-xs'>Workouts</p>
                    <p className='text-white font-semibold'>{week.workouts} days</p>
                  </div>
                  <div>
                    <p className='text-text-secondary text-xs'>Hydration</p>
                    <p className='text-white font-semibold'>{week.waterIntake}L avg</p>
                  </div>
                  <div className='flex items-end'>
                    <p className='text-green-400 font-semibold'>{week.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
