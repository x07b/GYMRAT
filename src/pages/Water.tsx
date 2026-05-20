import React, { useState } from 'react'
import React, { useState } from 'react'
import { DashboardNav, GlassCard, Button, CircularProgress } from '@/components'
import { Plus, Minus } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const hydrationHistory = [
  { time: '6:00', water: 0.25 },
  { time: '8:00', water: 0.75 },
  { time: '10:00', water: 1.25 },
  { time: '12:00', water: 1.5 },
  { time: '14:00', water: 2.0 },
  { time: '16:00', water: 2.3 },
  { time: '18:00', water: 2.5 },
  { time: '20:00', water: 1.8 },
]

export function Water() {
  const [currentWater, setCurrentWater] = useState(1.8)
  const goalWater = 3

  const addWater = (amount: number) => {
    setCurrentWater(Math.min(currentWater + amount, goalWater * 1.5))
  }

  const removeWater = (amount: number) => {
    setCurrentWater(Math.max(currentWater - amount, 0))
  }

  const percentage = (currentWater / goalWater) * 100

  return (
    <div className='min-h-screen bg-background'>
      <DashboardNav />

      {/* Main Content */}
      <div className='md:ml-64 pt-20 md:pt-0 px-4 md:px-8 py-8'>
        <div className='max-w-4xl'>
          {/* Header */}
          <div>
            <h1 className='text-4xl font-bold text-white mb-2'>Hydration Tracker 💧</h1>
            <p className='text-text-secondary mb-12'>Stay hydrated for peak performance</p>
          </div>

          {/* Main Hydration Card */}
          <GlassCard className='p-12 text-center mb-12'>
            <div className='flex justify-center mb-8'>
              <CircularProgress
                percentage={Math.min(percentage, 100)}
                size='lg'
                value={`${currentWater}L`}
                label={`of ${goalWater}L daily goal`}
              />
            </div>

            {/* Quick Add Buttons */}
            <div className='grid grid-cols-3 gap-4 mb-8'>
              <Button
                variant='secondary'
                className='flex items-center justify-center gap-2'
                onClick={() => addWater(0.25)}
              >
                <Plus size={20} />
                250ml
              </Button>
              <Button
                className='flex items-center justify-center gap-2'
                onClick={() => addWater(0.5)}
              >
                <Plus size={20} />
                500ml
              </Button>
              <Button
                variant='secondary'
                className='flex items-center justify-center gap-2'
                onClick={() => addWater(1)}
              >
                <Plus size={20} />
                1L
              </Button>
            </div>

            {/* Status Message */}
            <div className={`p-4 rounded-lg mb-8 ${currentWater >= goalWater ? 'bg-green-500/20 border border-green-500/50' : 'bg-blue-500/20 border border-blue-500/50'}`}>
              <p className={currentWater >= goalWater ? 'text-green-400' : 'text-blue-400'}>
                {currentWater >= goalWater
                  ? `🎉 Great job! You've reached your daily goal!`
                  : `You need ${(goalWater - currentWater).toFixed(2)}L more water today`}
              </p>
            </div>

            {/* Custom Input */}
            <div className='flex gap-2'>
              <input
                type='number'
                value={currentWater}
                onChange={(e) => setCurrentWater(Math.max(0, parseFloat(e.target.value) || 0))}
                className='flex-1 px-4 py-3 bg-white/10 border border-white/15 rounded-lg text-white text-center focus:outline-none focus:ring-2 focus:ring-blue-500'
                placeholder='Liters'
                step='0.1'
                min='0'
              />
              <span className='px-4 py-3 text-white font-semibold'>L</span>
            </div>
          </GlassCard>

          {/* Hydration Chart */}
          <GlassCard className='p-8 mb-8'>
            <h3 className='text-xl font-semibold text-white mb-6'>Today's Hydration Log</h3>
            <ResponsiveContainer width='100%' height={300}>
              <LineChart data={hydrationHistory}>
                <CartesianGrid strokeDasharray='3 3' stroke='#334155' />
                <XAxis dataKey='time' stroke='#94a3b8' />
                <YAxis stroke='#94a3b8' label={{ value: 'Liters', angle: -90, position: 'insideLeft' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #475569',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: '#fff' }}
                  formatter={(value) => `${value}L`}
                />
                <Line
                  type='monotone'
                  dataKey='water'
                  stroke='#0ea5e9'
                  dot={{ fill: '#0ea5e9', r: 5 }}
                  strokeWidth={3}
                  name='Water Intake'
                />
              </LineChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Tips */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            <GlassCard className='p-6'>
              <h3 className='text-white font-semibold mb-4'>💡 Hydration Tips</h3>
              <ul className='space-y-2 text-text-secondary text-sm'>
                <li>✓ Drink water with meals</li>
                <li>✓ Keep a water bottle with you</li>
                <li>✓ Drink water before, during, and after workouts</li>
                <li>✓ Set reminders to drink water regularly</li>
              </ul>
            </GlassCard>

            <GlassCard className='p-6'>
              <h3 className='text-white font-semibold mb-4'>⚡ Why Stay Hydrated?</h3>
              <ul className='space-y-2 text-text-secondary text-sm'>
                <li>✓ Better workout performance</li>
                <li>✓ Improved recovery</li>
                <li>✓ Enhanced metabolism</li>
                <li>✓ Better focus and energy</li>
              </ul>
            </GlassCard>
          </div>

          {/* Undo Button */}
          <div className='mt-8 flex justify-center'>
            <Button
              variant='secondary'
              className='flex items-center gap-2'
              onClick={() => removeWater(0.25)}
            >
              <Minus size={20} />
              Undo Last Entry
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
