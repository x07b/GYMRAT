export const mockUser = {
  id: "1",
  name: "Mahmoud",
  email: "mahmoud@gainai.local",
  age: 25,
  weight: 52.5,
  targetWeight: 70,
  height: 175,
  gender: "male",
  createdAt: "2024-01-15",
}

export const mockDashboardData = {
  dailyCalories: {
    current: 1850,
    goal: 3000,
    percentage: 62,
  },
  macros: {
    protein: { current: 90, goal: 120, percentage: 75 },
    carbs: { current: 210, goal: 400, percentage: 53 },
    fats: { current: 52, goal: 80, percentage: 65 },
  },
  hydration: {
    current: 2.2,
    goal: 3,
    percentage: 73,
    unit: "L",
  },
  weight: {
    current: 52.5,
    trend: "+2.5kg",
    trendPercentage: 5.0,
  },
  bmi: {
    value: 17.1,
    category: "Underweight",
  },
  workoutStreak: 12,
  lastWorkout: "Today - Chest Day",
}

export const mockMeals = [
  {
    id: "1",
    name: "Protein Pancakes",
    calories: 520,
    macros: { protein: 35, carbs: 65, fats: 12 },
    time: "08:30",
    category: "breakfast",
  },
  {
    id: "2",
    name: "Chicken & Rice",
    calories: 650,
    macros: { protein: 55, carbs: 70, fats: 15 },
    time: "13:00",
    category: "lunch",
  },
  {
    id: "3",
    name: "Protein Shake",
    calories: 280,
    macros: { protein: 40, carbs: 30, fats: 5 },
    time: "16:00",
    category: "snack",
  },
]

export const mockWorkouts = [
  { date: "2024-01-20", exercises: 5, volume: 150, difficulty: "Hard" },
  { date: "2024-01-19", exercises: 4, volume: 130, difficulty: "Medium" },
  { date: "2024-01-18", exercises: 6, volume: 160, difficulty: "Hard" },
  { date: "2024-01-17", exercises: 3, volume: 100, difficulty: "Light" },
  { date: "2024-01-16", exercises: 5, volume: 140, difficulty: "Medium" },
  { date: "2024-01-15", exercises: 4, volume: 120, difficulty: "Medium" },
]

export const mockProgressPhotos = [
  {
    id: "1",
    date: "2024-01-20",
    before: "Jan 1, 2024",
    after: "Jan 20, 2024",
    weightChange: "+2.5 kg",
  },
  {
    id: "2",
    date: "2024-01-10",
    before: "Dec 25, 2023",
    after: "Jan 10, 2024",
    weightChange: "+1.8 kg",
  },
]

export const mockTestimonials = [
  {
    id: "1",
    name: "Marcus Chen",
    role: "Software Engineer",
    image: "👨‍💻",
    quote: "Gained 8kg of muscle in 3 months. GainAI's personalized coaching and meal plans made it so easy!",
    rating: 5,
  },
  {
    id: "2",
    name: "James Rodriguez",
    role: "College Student",
    image: "👨‍🎓",
    quote: "Finally broke through my plateau! The AI recommendations for my workouts are game-changing.",
    rating: 5,
  },
  {
    id: "3",
    name: "David Kim",
    role: "Fitness Coach",
    image: "🏋️",
    quote: "Best tool for tracking progress. My clients love how intuitive it is.",
    rating: 5,
  },
]

export const pricingPlans = [
  {
    id: "free",
    name: "Free",
    price: 0,
    period: "Forever",
    description: "Perfect for getting started",
    features: [
      "Daily nutrition tracking",
      "Basic workout logging",
      "Weight tracking",
      "Up to 3 AI questions/day",
      "Mobile app access",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: 9.99,
    period: "/month",
    description: "For serious gainers",
    features: [
      "Everything in Free",
      "Unlimited AI coaching",
      "Advanced analytics & insights",
      "Meal plan generation",
      "Food photo analysis",
      "Workout programming",
      "Priority support",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    id: "lifetime",
    name: "Lifetime",
    price: 299,
    period: "One time",
    description: "Best value",
    features: [
      "Everything in Pro",
      "Lifetime access",
      "Priority support",
      "Early access to new features",
      "No ads or limits",
    ],
    cta: "Get Lifetime",
    highlighted: false,
  },
]

export const faqs = [
  {
    id: "1",
    question: "How accurate is the calorie tracking?",
    answer: "Our AI-powered food recognition uses advanced computer vision to analyze meal photos with 95%+ accuracy compared to manual entry.",
  },
  {
    id: "2",
    question: "Can I use GainAI without a gym membership?",
    answer: "Yes! You can log home workouts, bodyweight exercises, and the AI will adapt recommendations based on your available equipment.",
  },
  {
    id: "3",
    question: "How does the AI coach work?",
    answer: "Our AI analyzes your data, goals, and progress to provide personalized recommendations for meals, workouts, and lifestyle changes.",
  },
  {
    id: "4",
    question: "Is there an offline mode?",
    answer: "Yes, the app works offline and syncs your data once you're back online.",
  },
  {
    id: "5",
    question: "Can I sync with other fitness apps?",
    answer: "Currently we support manual input, but we're working on integrations with popular fitness trackers and apps.",
  },
]
