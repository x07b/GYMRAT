import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Login } from '@/pages/Login'
import { Dashboard } from '@/pages/Dashboard'
import { Nutrition } from '@/pages/Nutrition'
import { Water } from '@/pages/Water'
import { Workouts } from '@/pages/Workouts'
import { Progress } from '@/pages/Progress'
import { Coach } from '@/pages/Coach'
import { CheckIn } from '@/pages/CheckIn'
import { Settings } from '@/pages/Settings'

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = localStorage.getItem('gainai_auth')
  return isAuthenticated ? <>{children}</> : <Navigate to='/login' replace />
}

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Auth Routes */}
        <Route path='/login' element={<Login />} />

        {/* Protected Routes */}
        <Route path='/dashboard' element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path='/nutrition' element={<ProtectedRoute><Nutrition /></ProtectedRoute>} />
        <Route path='/water' element={<ProtectedRoute><Water /></ProtectedRoute>} />
        <Route path='/workouts' element={<ProtectedRoute><Workouts /></ProtectedRoute>} />
        <Route path='/progress' element={<ProtectedRoute><Progress /></ProtectedRoute>} />
        <Route path='/coach' element={<ProtectedRoute><Coach /></ProtectedRoute>} />
        <Route path='/checkin' element={<ProtectedRoute><CheckIn /></ProtectedRoute>} />
        <Route path='/settings' element={<ProtectedRoute><Settings /></ProtectedRoute>} />

        {/* Fallback */}
        <Route path='*' element={<Navigate to='/login' replace />} />
      </Routes>
    </Router>
  )
}
