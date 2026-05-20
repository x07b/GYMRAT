// User Types
export interface User {
  id: string
  name: string
  email: string
  age: number
  weight: number
  targetWeight: number
  height: number
  gender: 'male' | 'female' | 'other'
  createdAt: string
}

// Nutrition Types
export interface Meal {
  id: string
  name: string
  calories: number
  macros: {
    protein: number
    carbs: number
    fats: number
  }
  time: string
  category: 'breakfast' | 'lunch' | 'dinner' | 'snack'
}

export interface DailyNutrition {
  date: string
  calories: {
    current: number
    goal: number
  }
  macros: {
    protein: { current: number; goal: number }
    carbs: { current: number; goal: number }
    fats: { current: number; goal: number }
  }
  meals: Meal[]
}

// Workout Types
export interface Exercise {
  id: string
  name: string
  sets: number
  reps: number
  weight: number
  notes?: string
}

export interface Workout {
  id: string
  date: string
  type: 'push' | 'pull' | 'legs' | 'upper' | 'lower' | 'full'
  exercises: Exercise[]
  duration: number
  notes?: string
}

// Progress Types
export interface ProgressEntry {
  id: string
  date: string
  weight: number
  measurements: {
    chest: number
    arms: number
    waist: number
    thighs: number
  }
  photos: string[]
  notes?: string
}

// Dashboard Types
export interface DashboardData {
  dailyCalories: {
    current: number
    goal: number
    percentage: number
  }
  macros: {
    protein: { current: number; goal: number; percentage: number }
    carbs: { current: number; goal: number; percentage: number }
    fats: { current: number; goal: number; percentage: number }
  }
  hydration: {
    current: number
    goal: number
    percentage: number
    unit: string
  }
  weight: {
    current: number
    trend: string
    trendPercentage: number
  }
  bmi: {
    value: number
    category: string
  }
  workoutStreak: number
  lastWorkout: string
}

// Chat Types
export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

// Check-in Types
export interface DailyCheckIn {
  id: string
  date: string
  water: boolean
  calories: boolean
  workout: boolean
  mood: string
  sleep: number
  notes: string
}

// Pricing Types
export interface PricingPlan {
  id: string
  name: string
  price: number
  period: string
  description: string
  features: string[]
  cta: string
  highlighted: boolean
}

// Testimonial Types
export interface Testimonial {
  id: string
  name: string
  role: string
  image: string
  quote: string
  rating: number
}

// FAQ Types
export interface FAQ {
  id: string
  question: string
  answer: string
}
