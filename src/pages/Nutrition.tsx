import React, { useState } from 'react'
import { DashboardNav, GlassCard, Button, CircularProgress } from '@/components'
import { mockMeals } from '@/utils/mockData'
import { Plus, Camera, Search } from 'lucide-react'
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts'

const macroData = [
  { name: 'Protein', value: 130, fill: '#22C55E' },
  { name: 'Carbs', value: 275, fill: '#F59E0B' },
  { name: 'Fats', value: 62, fill: '#EF4444' },
]

export function Nutrition() {
  const [meals, setMeals] = useState(mockMeals)

  const totalCalories = meals.reduce((sum, meal) => sum + meal.calories, 0)
  const totalProtein = meals.reduce((sum, meal) => sum + meal.macros.protein, 0)
  const totalCarbs = meals.reduce((sum, meal) => sum + meal.macros.carbs, 0)
  const totalFats = meals.reduce((sum, meal) => sum + meal.macros.fats, 0)

  const mealsByCategory = {
    breakfast: meals.filter(m => m.category === 'breakfast'),
    lunch: meals.filter(m => m.category === 'lunch'),
    dinner: meals.filter(m => m.category === 'dinner'),
    snack: meals.filter(m => m.category === 'snack'),
  }

  return (
    <div className='min-h-screen bg-background'>
      <DashboardNav />

      {/* Main Content */}
      <div className='md:ml-64 pt-20 md:pt-0 px-4 md:px-8 py-8'>
        <div className='max-w-7xl'>
          {/* Header */}
          <div className='flex items-center justify-between mb-12'>
            <div>
              <h1 className='text-4xl font-bold text-white mb-2'>Nutrition Tracker 🍎</h1>
              <p className='text-text-secondary'>Track your daily meals and macros</p>
            </div>
            <div className='flex gap-4'>
              <Button variant='secondary' className='flex items-center gap-2'>
                <Camera size={20} />
                Photo
              </Button>
              <Button className='flex items-center gap-2'>
                <Plus size={20} />
                Add Meal
              </Button>
            </div>
          </div>

          {/* Daily Summary */}
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8'>
            {/* Calorie Card */}
            <GlassCard className='flex flex-col items-center p-8'>
              <h3 className='text-text-secondary font-semibold mb-6'>Total Calories</h3>
              <CircularProgress
                percentage={Math.min((totalCalories / 3000) * 100, 100)}
                size='lg'
                value={totalCalories}
                label='of 3000 kcal'
              />
            </GlassCard>

            {/* Macro Distribution */}
            <GlassCard className='p-8'>
              <h3 className='text-white font-semibold mb-6'>Macro Distribution</h3>
              <ResponsiveContainer width='100%' height={200}>
                <PieChart>
                  <Pie
                    data={macroData}
                    cx='50%'
                    cy='50%'
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={2}
                    dataKey='value'
                  >
                    {macroData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #475569',
                      borderRadius: '8px',
                    }}
                    labelStyle={{ color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </GlassCard>

            {/* Macro Breakdown */}
            <div className='space-y-4'>
              <GlassCard className='p-6 bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20'>
                <h3 className='text-text-secondary font-semibold mb-2'>Protein</h3>
                <p className='text-3xl font-bold text-white'>{totalProtein}g</p>
                <p className='text-sm text-text-secondary'>of 150g (87%)</p>
              </GlassCard>
              <GlassCard className='p-6 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/20'>
                <h3 className='text-text-secondary font-semibold mb-2'>Carbs</h3>
                <p className='text-3xl font-bold text-white'>{totalCarbs}g</p>
                <p className='text-sm text-text-secondary'>of 350g (79%)</p>
              </GlassCard>
              <GlassCard className='p-6 bg-gradient-to-br from-red-500/10 to-pink-500/10 border-red-500/20'>
                <h3 className='text-text-secondary font-semibold mb-2'>Fats</h3>
                <p className='text-3xl font-bold text-white'>{totalFats}g</p>
                <p className='text-sm text-text-secondary'>of 100g (62%)</p>
              </GlassCard>
            </div>
          </div>

          {/* Meals by Category */}
          <div className='space-y-8'>
            {Object.entries(mealsByCategory).map(([category, categoryMeals]) => (
              <div key={category}>
                <h3 className='text-xl font-semibold text-white mb-4 capitalize'>
                  {category} {category === 'breakfast' ? '🌅' : category === 'lunch' ? '🍽️' : category === 'dinner' ? '🌙' : '🥤'}
                </h3>
                <div className='space-y-3'>
                  {categoryMeals.length > 0 ? (
                    categoryMeals.map((meal) => (
                      <GlassCard key={meal.id} className='p-6 hover:shadow-lg'>
                        <div className='flex items-center justify-between mb-4'>
                          <div>
                            <h4 className='text-white font-semibold text-lg'>{meal.name}</h4>
                            <p className='text-text-secondary text-sm'>{meal.time}</p>
                          </div>
                          <p className='text-orange-400 font-bold text-2xl'>{meal.calories}</p>
                        </div>
                        <div className='flex gap-6 text-sm'>
                          <div>
                            <p className='text-text-secondary'>Protein</p>
                            <p className='text-green-400 font-semibold'>{meal.macros.protein}g</p>
                          </div>
                          <div>
                            <p className='text-text-secondary'>Carbs</p>
                            <p className='text-yellow-400 font-semibold'>{meal.macros.carbs}g</p>
                          </div>
                          <div>
                            <p className='text-text-secondary'>Fats</p>
                            <p className='text-red-400 font-semibold'>{meal.macros.fats}g</p>
                          </div>
                        </div>
                      </GlassCard>
                    ))
                  ) : (
                    <GlassCard className='p-8 text-center'>
                      <p className='text-text-secondary'>No meals logged yet</p>
                      <Button variant='secondary' className='mt-4'>Add Meal</Button>
                    </GlassCard>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Add */}
          <div className='mt-12 grid grid-cols-2 md:grid-cols-4 gap-4'>
            <GlassCard className='p-6 text-center cursor-pointer hover:shadow-lg'>
              <p className='text-3xl mb-2'>🥚</p>
              <p className='text-white font-semibold text-sm'>Egg Whites</p>
            </GlassCard>
            <GlassCard className='p-6 text-center cursor-pointer hover:shadow-lg'>
              <p className='text-3xl mb-2'>🐔</p>
              <p className='text-white font-semibold text-sm'>Chicken Breast</p>
            </GlassCard>
            <GlassCard className='p-6 text-center cursor-pointer hover:shadow-lg'>
              <p className='text-3xl mb-2'>🍚</p>
              <p className='text-white font-semibold text-sm'>Rice</p>
            </GlassCard>
            <GlassCard className='p-6 text-center cursor-pointer hover:shadow-lg'>
              <p className='text-3xl mb-2'>🥑</p>
              <p className='text-white font-semibold text-sm'>Avocado</p>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  )
}
