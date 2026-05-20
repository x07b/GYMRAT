import React, { useState } from 'react'
import { DashboardNav, GlassCard, Button } from '@/components'
import { mockWorkouts } from '@/utils/mockData'
import { Plus, Flame, Dumbbell } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'

export function Workouts() {
  const [selectedProgram, setSelectedProgram] = useState('PPL')

  const programs = [
    { id: 'PPL', name: 'Push/Pull/Legs', emoji: '🔄' },
    { id: 'UPPER', name: 'Upper/Lower', emoji: '⬆️⬇️' },
    { id: 'FULL', name: 'Full Body', emoji: '💪' },
    { id: 'CUSTOM', name: 'Custom', emoji: '⚙️' },
  ]

  const workoutSplits = {
    PPL: [
      { day: 'Monday', name: 'Push', exercises: 5, focus: 'Chest, Shoulders, Triceps' },
      { day: 'Tuesday', name: 'Pull', exercises: 5, focus: 'Back, Biceps' },
      { day: 'Wednesday', name: 'Legs', exercises: 5, focus: 'Quadriceps, Hamstrings, Calves' },
      { day: 'Thursday', name: 'Push', exercises: 5, focus: 'Chest, Shoulders, Triceps' },
      { day: 'Friday', name: 'Pull', exercises: 5, focus: 'Back, Biceps' },
      { day: 'Saturday', name: 'Legs', exercises: 5, focus: 'Quadriceps, Hamstrings, Calves' },
      { day: 'Sunday', name: 'Rest', exercises: 0, focus: 'Recovery' },
    ],
  }

  const todayWorkout = workoutSplits[selectedProgram as keyof typeof workoutSplits]?.[0] || null

  return (
    <div className='min-h-screen bg-background'>
      <DashboardNav />

      {/* Main Content */}
      <div className='md:ml-64 pt-20 md:pt-0 px-4 md:px-8 py-8'>
        <div className='max-w-7xl'>
          {/* Header */}
          <div className='flex items-center justify-between mb-12'>
            <div>
              <h1 className='text-4xl font-bold text-white mb-2'>Workout Tracker 💪</h1>
              <p className='text-text-secondary'>Track your exercises and progressive overload</p>
            </div>
            <Button className='flex items-center gap-2'>
              <Plus size={20} />
              Log Workout
            </Button>
          </div>

          {/* Program Selection */}
          <div className='mb-12'>
            <h3 className='text-xl font-semibold text-white mb-4'>Choose Program</h3>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
              {programs.map((program) => (
                <GlassCard
                  key={program.id}
                  className={`p-6 text-center cursor-pointer transition-all ${
                    selectedProgram === program.id
                      ? 'ring-2 ring-blue-500 bg-blue-500/10'
                      : 'hover:bg-white/15'
                  }`}
                  onClick={() => setSelectedProgram(program.id)}
                >
                  <p className='text-3xl mb-2'>{program.emoji}</p>
                  <p className='text-white font-semibold text-sm'>{program.name}</p>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Today's Workout */}
          {todayWorkout && (
            <GlassCard className='p-8 mb-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 border-blue-500/30'>
              <h2 className='text-2xl font-bold text-white mb-4'>Today's Focus: {todayWorkout.name}</h2>
              <p className='text-text-secondary mb-4'>{todayWorkout.focus}</p>
              <div className='grid grid-cols-2 gap-4'>
                <div>
                  <p className='text-text-secondary text-sm'>Planned Exercises</p>
                  <p className='text-3xl font-bold text-white'>{todayWorkout.exercises}</p>
                </div>
                <Button className='w-full'>Start Workout</Button>
              </div>
            </GlassCard>
          )}

          {/* Weekly Schedule */}
          <div className='mb-12'>
            <h3 className='text-xl font-semibold text-white mb-6'>Weekly Schedule</h3>
            <div className='grid grid-cols-1 md:grid-cols-7 gap-3'>
              {workoutSplits[selectedProgram as keyof typeof workoutSplits]?.map((split, i) => (
                <GlassCard
                  key={i}
                  className={`p-4 text-center ${
                    i % 7 === new Date().getDay()
                      ? 'bg-blue-500/20 border-blue-500/50'
                      : ''
                  }`}
                >
                  <p className='text-white font-semibold text-sm mb-2'>{split.day.slice(0, 3)}</p>
                  <p className='text-2xl mb-1'>{split.exercises > 0 ? '🏋️' : '😴'}</p>
                  <p className='text-text-secondary text-xs font-semibold'>{split.name}</p>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Volume Progress */}
          <GlassCard className='p-8 mb-8'>
            <h3 className='text-xl font-semibold text-white mb-6'>Weekly Volume Trend</h3>
            <ResponsiveContainer width='100%' height={300}>
              <AreaChart data={mockWorkouts}>
                <defs>
                  <linearGradient id='colorVolume' x1='0' y1='0' x2='0' y2='1'>
                    <stop offset='5%' stopColor='#0ea5e9' stopOpacity={0.8} />
                    <stop offset='95%' stopColor='#0ea5e9' stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray='3 3' stroke='#334155' />
                <XAxis dataKey='date' stroke='#94a3b8' />
                <YAxis stroke='#94a3b8' />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #475569',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: '#fff' }}
                  formatter={(value) => `${value} reps`}
                />
                <Area
                  type='monotone'
                  dataKey='volume'
                  stroke='#0ea5e9'
                  fillOpacity={1}
                  fill='url(#colorVolume)'
                />
              </AreaChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Recent Workouts */}
          <div className='mb-12'>
            <h3 className='text-xl font-semibold text-white mb-6'>Recent Workouts</h3>
            <div className='space-y-4'>
              {mockWorkouts.map((workout, i) => (
                <GlassCard key={i} className='p-6 hover:shadow-lg'>
                  <div className='flex items-center justify-between'>
                    <div>
                      <h4 className='text-white font-semibold text-lg'>{workout.date}</h4>
                      <p className='text-text-secondary text-sm'>{workout.exercises} exercises • {workout.difficulty}</p>
                    </div>
                    <div className='text-right'>
                      <p className='text-2xl font-bold text-blue-400 flex items-center gap-2'>
                        <Flame size={24} className='text-orange-400' />
                        {workout.volume}
                      </p>
                      <p className='text-xs text-text-secondary'>volume</p>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Personal Records */}
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            <GlassCard className='p-8 text-center'>
              <Dumbbell className='mx-auto mb-4 text-yellow-400' size={32} />
              <h4 className='text-white font-semibold mb-2'>Bench Press</h4>
              <p className='text-3xl font-bold text-yellow-400'>140kg</p>
              <p className='text-xs text-text-secondary mt-2'>Personal Record</p>
            </GlassCard>
            <GlassCard className='p-8 text-center'>
              <Dumbbell className='mx-auto mb-4 text-orange-400' size={32} />
              <h4 className='text-white font-semibold mb-2'>Deadlift</h4>
              <p className='text-3xl font-bold text-orange-400'>200kg</p>
              <p className='text-xs text-text-secondary mt-2'>Personal Record</p>
            </GlassCard>
            <GlassCard className='p-8 text-center'>
              <Dumbbell className='mx-auto mb-4 text-red-400' size={32} />
              <h4 className='text-white font-semibold mb-2'>Squat</h4>
              <p className='text-3xl font-bold text-red-400'>180kg</p>
              <p className='text-xs text-text-secondary mt-2'>Personal Record</p>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  )
}
