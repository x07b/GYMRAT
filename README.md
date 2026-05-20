# GainAI - AI-Powered Health & Fitness Assistant

A premium, futuristic web application designed to help users track nutrition, hydration, workouts, and progress with AI-powered coaching.

## Features

### Core Features
- 🎯 **Smart Nutrition Tracking** - AI-powered calorie and macro tracking with food photo analysis
- 💧 **Hydration Monitor** - Track daily water intake with smart reminders and analytics
- 💪 **Workout Logging** - Log exercises with sets, reps, and progressive overload tracking
- 📈 **Progress Analytics** - Visual insights with weight tracking and body measurements
- 🤖 **AI Coach Chat** - Get personalized recommendations and fitness advice
- ✅ **Daily Check-in** - Track mood, sleep, and daily achievements
- 📱 **Responsive Design** - Seamless experience across mobile, tablet, and desktop

### Authentication
- Sign up / Sign in
- Social login (Google, Apple)
- Secure password management
- Session management

### Dashboard
- Daily progress overview
- Calorie and macro tracking
- Hydration status
- Workout streak
- AI recommendations
- Quick action buttons

### Pages Included
1. **Landing Page** - Features, pricing, testimonials, FAQ
2. **Dashboard** - Main analytics hub with daily summaries
3. **Nutrition Tracker** - Meal logging with macro breakdown
4. **Water Tracker** - Hydration tracking with smart buttons
5. **Workout Tracker** - Exercise logging with PPL/Upper-Lower splits
6. **Progress Page** - Weight charts and body measurements
7. **AI Coach** - ChatGPT-style AI assistant
8. **Daily Check-in** - Quick daily questionnaire
9. **Settings** - Account management and preferences

## Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom glass-morphism components
- **Routing**: React Router DOM
- **Charts**: Recharts for analytics
- **Icons**: Lucide React
- **Animations**: Framer Motion compatible
- **Build Tool**: Vite
- **Package Manager**: npm/yarn/pnpm

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.tsx
│   ├── GlassCard.tsx
│   ├── CircularProgress.tsx
│   ├── Navigation.tsx
│   ├── DashboardNav.tsx
│   └── Footer.tsx
├── pages/              # Page components
│   ├── Landing.tsx
│   ├── SignIn.tsx
│   ├── SignUp.tsx
│   ├── Dashboard.tsx
│   ├── Nutrition.tsx
│   ├── Water.tsx
│   ├── Workouts.tsx
│   ├── Progress.tsx
│   ├── Coach.tsx
│   ├── CheckIn.tsx
│   └── Settings.tsx
├── utils/              # Utility functions
│   ├── cn.ts           # Class name utility
│   └── mockData.ts     # Mock data for development
├── index.css           # Global styles
├── App.tsx             # Main app component
└── main.tsx            # Entry point
```

## Getting Started

### Installation

```bash
# Install dependencies
npm install
# or
yarn install
# or
pnpm install
```

### Development

```bash
# Start dev server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## Design System

### Colors
- **Primary**: #007AFF → #7C3AED (Blue to Purple gradient)
- **Background**: #F8FAFC (Light mode) / #0F172A (Dark mode)
- **Cards**: rgba(255,255,255,0.75) with glassmorphism effect
- **Success**: #22C55E
- **Warning**: #F59E0B
- **Text Primary**: #0F172A
- **Text Secondary**: #64748B

### Components
- **Rounded Corners**: 24px default
- **Glass Cards**: Blur effect with translucent backgrounds
- **Circular Progress**: Animated progress rings
- **Smooth Animations**: Fade, slide, and scale transitions
- **Responsive Grid**: Responsive grid layouts

### Typography
- **Font Family**: Inter, SF Pro Display
- **Headings**: Bold, large headlines
- **Body**: Regular weight, readable line height
- **Accent**: Gradient text for emphasis

## Features Implementation Details

### Nutrition Tracker
- Track meals by category (breakfast, lunch, dinner, snacks)
- Calculate total calories and macros
- Pie chart distribution of macros
- Quick-add common food items

### Water Tracker
- Circular progress ring for daily goal
- Quick buttons for common amounts (250ml, 500ml, 1L)
- Hydration history chart
- Custom input for exact amounts

### Workout Tracker
- Multiple split options (PPL, Upper/Lower, Full Body)
- Weekly schedule view
- Volume trend chart
- Personal records display
- Recent workouts log

### Progress Tracker
- Weight tracking chart
- Body measurement tracking
- Progress photos comparison
- Weekly summaries with metrics

### AI Coach
- Chat interface similar to ChatGPT
- Quick question suggestions
- Message timestamps
- Realistic AI responses

### Daily Check-in
- Toggle-based quick answers
- Mood emoji selector
- Sleep duration slider
- Notes field for daily reflections
- Streak counter

### Settings
- Profile management
- Goals customization
- Theme toggle (dark/light)
- Notification preferences
- Security settings
- Subscription management

## API Integration Points

Ready for integration with:
- **Supabase** - Authentication and database
- **OpenAI** - AI Coach functionality
- **Image Upload Service** - Food photo analysis
- **Push Notifications** - Hydration and meal reminders

## Mock Data

The app includes comprehensive mock data for all pages. Replace with real API calls:
- `mockUser` - Current user profile
- `mockDashboardData` - Dashboard metrics
- `mockMeals` - Sample meals
- `mockWorkouts` - Recent workouts
- `mockTestimonials` - Landing page testimonials
- `pricingPlans` - Pricing tiers
- `faqs` - Frequently asked questions

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimizations

- Lazy loading for routes
- Memoized components
- Optimized re-renders
- Efficient chart rendering
- CSS-in-JS optimization via Tailwind

## Future Enhancements

- Real API integration with Supabase
- OpenAI integration for AI coaching
- Image upload and food analysis
- Push notifications
- Offline support (PWA)
- Dark mode toggle
- User authentication flow
- Data export functionality
- Social features (friend challenges, sharing)
- Advanced analytics and insights

## License

MIT License - feel free to use this template for your projects

## Support

For issues, features, or questions, please open an issue in the repository.

---

**GainAI** - Your AI-powered muscle and nutrition coach.
