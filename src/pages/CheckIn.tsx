import React, { useState } from 'react'
import React, { useState } from 'react'
import { DashboardNav, GlassCard, Button } from '@/components'
import { CheckCircle, Heart } from 'lucide-react'

interface CheckInData {
  water: boolean
  calories: boolean
  workout: boolean
  mood: string
  sleep: number
  notes: string
}

export function CheckIn() {
  const [checkInData, setCheckInData] = useState<CheckInData>({
    water: false,
    calories: false,
    workout: false,
    mood: '',
    sleep: 7,
    notes: '',
  })

  const moodEmojis = ['😢', '😕', '😐', '🙂', '😄', '🤩']

  const handleCheckIn = () => {
    console.log('Check-in submitted:', checkInData)
    alert('✅ Daily check-in saved! Great job!')
  }

  const completedItems = [
    checkInData.water && 'Water',
    checkInData.calories && 'Calories',
    checkInData.workout && 'Workout',
  ].filter(Boolean)

  return (
    <div className='min-h-screen bg-background'>
      <DashboardNav />

      {/* Main Content */}
      <div className='md:ml-64 pt-20 md:pt-0 px-4 md:px-8 py-8'>
        <div className='max-w-2xl mx-auto'>
          {/* Header */}
          <div className='mb-12'>
            <h1 className='text-4xl font-bold text-white mb-2'>Daily Check-In ✅</h1>
            <p className='text-text-secondary'>How was your day? Let's review your progress</p>
          </div>

          {/* Progress Summary */}
          <GlassCard className='p-8 mb-8 bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/30'>
            <div className='flex items-center justify-between mb-6'>
              <h3 className='text-xl font-semibold text-white'>Today's Completion</h3>
              <span className='text-4xl'>🎯</span>
            </div>
            {completedItems.length > 0 ? (
              <div>
                <p className='text-text-secondary mb-4'>Great progress today! You completed:</p>
                <div className='flex flex-wrap gap-3'>
                  {completedItems.map((item, i) => (
                    <div key={i} className='flex items-center gap-2 px-4 py-2 bg-green-500/20 rounded-lg'>
                      <CheckCircle size={20} className='text-green-400' />
                      <span className='text-green-300'>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className='text-text-secondary'>Start checking off your goals below!</p>
            )}
          </GlassCard>

          {/* Check Items */}
          <div className='space-y-6 mb-8'>
            {/* Water */}
            <GlassCard className='p-6'>
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-4'>
                  <span className='text-4xl'>💧</span>
                  <div>
                    <h3 className='text-white font-semibold text-lg'>Did you drink enough water?</h3>
                    <p className='text-text-secondary text-sm'>Target: 3L daily</p>
                  </div>
                </div>
                <button
                  onClick={() => setCheckInData({ ...checkInData, water: !checkInData.water })}
                  className={`relative w-14 h-8 rounded-full transition-all ${
                    checkInData.water
                      ? 'bg-gradient-to-r from-blue-500 to-blue-600'
                      : 'bg-white/10'
                  }`}
                >
                  <div
                    className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${
                      checkInData.water ? 'right-1' : 'left-1'
                    }`}
                  />
                </button>
              </div>
            </GlassCard>

            {/* Calories */}
            <GlassCard className='p-6'>
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-4'>
                  <span className='text-4xl'>🍽️</span>
                  <div>
                    <h3 className='text-white font-semibold text-lg'>Did you hit your calorie goal?</h3>
                    <p className='text-text-secondary text-sm'>Target: 3000 kcal daily</p>
                  </div>
                </div>
                <button
                  onClick={() => setCheckInData({ ...checkInData, calories: !checkInData.calories })}
                  className={`relative w-14 h-8 rounded-full transition-all ${
                    checkInData.calories
                      ? 'bg-gradient-to-r from-orange-500 to-red-500'
                      : 'bg-white/10'
                  }`}
                >
                  <div
                    className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${
                      checkInData.calories ? 'right-1' : 'left-1'
                    }`}
                  />
                </button>
              </div>
            </GlassCard>

            {/* Workout */}
            <GlassCard className='p-6'>
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-4'>
                  <span className='text-4xl'>💪</span>
                  <div>
                    <h3 className='text-white font-semibold text-lg'>Did you train today?</h3>
                    <p className='text-text-secondary text-sm'>Keep your streak going</p>
                  </div>
                </div>
                <button
                  onClick={() => setCheckInData({ ...checkInData, workout: !checkInData.workout })}
                  className={`relative w-14 h-8 rounded-full transition-all ${
                    checkInData.workout
                      ? 'bg-gradient-to-r from-red-500 to-pink-500'
                      : 'bg-white/10'
                  }`}
                >
                  <div
                    className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${
                      checkInData.workout ? 'right-1' : 'left-1'
                    }`}
                  />
                </button>
              </div>
            </GlassCard>

            {/* Mood */}
            <GlassCard className='p-6'>
              <h3 className='text-white font-semibold text-lg mb-4 flex items-center gap-2'>
                <Heart size={24} className='text-red-400' />
                How are you feeling?
              </h3>
              <div className='flex justify-between gap-4'>
                {moodEmojis.map((emoji, i) => (
                  <button
                    key={i}
                    onClick={() => setCheckInData({ ...checkInData, mood: emoji })}
                    className={`text-4xl p-4 rounded-lg transition-all ${
                      checkInData.mood === emoji
                        ? 'bg-blue-500/30 border-2 border-blue-500 scale-110'
                        : 'bg-white/15/50 hover:bg-white/15'
                    }`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </GlassCard>

            {/* Sleep */}
            <GlassCard className='p-6'>
              <label className='block'>
                <h3 className='text-white font-semibold text-lg mb-4'>How much sleep did you get?</h3>
                <div className='flex items-center gap-4'>
                  <input
                    type='range'
                    min='0'
                    max='12'
                    step='0.5'
                    value={checkInData.sleep}
                    onChange={(e) => setCheckInData({ ...checkInData, sleep: parseFloat(e.target.value) })}
                    className='flex-1 h-3 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500'
                  />
                  <div className='text-center min-w-12'>
                    <p className='text-3xl font-bold text-blue-400'>{checkInData.sleep}</p>
                    <p className='text-xs text-text-secondary'>hours</p>
                  </div>
                </div>
              </label>
            </GlassCard>

            {/* Notes */}
            <GlassCard className='p-6'>
              <label className='block'>
                <h3 className='text-white font-semibold text-lg mb-4'>Any notes?</h3>
                <textarea
                  value={checkInData.notes}
                  onChange={(e) => setCheckInData({ ...checkInData, notes: e.target.value })}
                  placeholder='How did you feel today? Any challenges or victories to note...'
                  className='w-full px-4 py-3 bg-white/15 border border-white/10 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none'
                  rows={4}
                />
              </label>
            </GlassCard>
          </div>

          {/* Submit Button */}
          <Button size='lg' className='w-full' onClick={handleCheckIn}>
            Save Daily Check-In 🎯
          </Button>

          {/* Streak Card */}
          <GlassCard className='mt-8 p-8 text-center bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/30'>
            <p className='text-text-secondary mb-2'>Current Streak</p>
            <p className='text-5xl font-bold gradient-text mb-2'>12 Days 🔥</p>
            <p className='text-text-secondary'>Keep it up! You're on fire!</p>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
