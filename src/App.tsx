import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Landing } from '@/pages/Landing'
import { SignIn } from '@/pages/SignIn'
import { SignUp } from '@/pages/SignUp'
import { Dashboard } from '@/pages/Dashboard'
import { Nutrition } from '@/pages/Nutrition'
import { Water } from '@/pages/Water'
import { Workouts } from '@/pages/Workouts'
import { Progress } from '@/pages/Progress'
import { Coach } from '@/pages/Coach'
import { CheckIn } from '@/pages/CheckIn'
import { Settings } from '@/pages/Settings'

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path='/' element={<Landing />} />
        <Route path='/signin' element={<SignIn />} />
        <Route path='/signup' element={<SignUp />} />

        {/* Protected Routes */}
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/nutrition' element={<Nutrition />} />
        <Route path='/water' element={<Water />} />
        <Route path='/workouts' element={<Workouts />} />
        <Route path='/progress' element={<Progress />} />
        <Route path='/coach' element={<Coach />} />
        <Route path='/checkin' element={<CheckIn />} />
        <Route path='/settings' element={<Settings />} />

        {/* Fallback */}
        <Route path='*' element={<Navigate to='/' replace />} />
      </Routes>
    </Router>
  )
}
