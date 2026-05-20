# GainAI - Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Install Dependencies
```bash
npm install
# or
yarn install
# or
pnpm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

The app will automatically open at `http://localhost:5173`

### Step 3: Explore the App

**Homepage** (`/`)
- View landing page with features, pricing, testimonials
- Click "Get Started" to go to sign up

**Authentication** (`/signin`, `/signup`)
- Sign in with dummy credentials or sign up
- Currently uses mock authentication (instant redirect to dashboard)

**Dashboard** (`/dashboard`)
- View your daily metrics
- See calorie progress, macros, hydration
- View AI recommendations
- Access quick action buttons

**Nutrition** (`/nutrition`)
- Track meals throughout the day
- See macro breakdown with pie chart
- View daily totals

**Hydration** (`/water`)
- Log water intake
- View hydration progress with circular indicator
- See today's hydration history

**Workouts** (`/workouts`)
- Select workout split (PPL, Upper/Lower, Full Body)
- View weekly schedule
- See volume trends and personal records

**Progress** (`/progress`)
- View weight tracking chart
- Track body measurements
- Upload progress photos (mock)
- See weekly summaries

**AI Coach** (`/coach`)
- Chat with AI coach
- Ask fitness and nutrition questions
- Get personalized recommendations

**Daily Check-in** (`/checkin`)
- Quick questionnaire
- Track mood and sleep
- View completion streak

**Settings** (`/settings`)
- Edit profile information
- Customize goals
- Toggle dark/light mode
- Manage notifications
- Subscription management

## 📁 Project Structure

```
gainai/
├── src/
│   ├── components/          # Reusable components
│   │   ├── Button.tsx
│   │   ├── GlassCard.tsx
│   │   ├── CircularProgress.tsx
│   │   ├── Navigation.tsx
│   │   ├── DashboardNav.tsx
│   │   └── Footer.tsx
│   ├── pages/               # Page components
│   │   ├── Landing.tsx
│   │   ├── SignIn.tsx
│   │   ├── SignUp.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Nutrition.tsx
│   │   ├── Water.tsx
│   │   ├── Workouts.tsx
│   │   ├── Progress.tsx
│   │   ├── Coach.tsx
│   │   ├── CheckIn.tsx
│   │   └── Settings.tsx
│   ├── utils/
│   │   ├── cn.ts           # Class name utility
│   │   └── mockData.ts     # Mock data
│   ├── types/
│   │   └── index.ts        # TypeScript types
│   ├── App.tsx             # Main app with routing
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── index.html              # HTML template
├── package.json            # Dependencies
├── tsconfig.json           # TypeScript config
├── tailwind.config.js      # Tailwind config
├── vite.config.ts          # Vite config
└── postcss.config.js       # PostCSS config
```

## 🎨 Design Preview

### Landing Page
- Hero section with gradient background
- Features grid (6 items)
- Analytics section
- Testimonials carousel
- Pricing cards with toggles
- FAQ accordion
- Footer with links

### Dashboard
- Welcome message
- 4 quick stat cards (calories, protein, hydration, weight)
- Calorie trend bar chart
- Weight progress line chart
- Today's macros breakdown
- AI recommendation card
- Weekly stats
- Quick action buttons

### Other Pages
- Consistent dark mode theme for dashboard pages
- Glass card effects
- Smooth transitions
- Mobile-first responsive design
- Accessible color contrast

## 🔧 Configuration

### Environment Variables
Create `.env.local`:
```
VITE_SUPABASE_URL=your_url
VITE_SUPABASE_ANON_KEY=your_key
VITE_OPENAI_API_KEY=your_key
```

(Not required for development with mock data)

### Tailwind Customization
Edit `tailwind.config.js` to customize:
- Colors
- Typography
- Spacing
- Border radius
- Shadows
- Animations

## 📊 Data Flow

### Mock Data
Currently using mock data stored in `src/utils/mockData.ts`. Replace with API calls when ready.

### Example Data Integration
```typescript
// Replace this:
const { mockDashboardData } = require('@/utils/mockData')

// With this:
const [dashboardData, setDashboardData] = useState(null)
useEffect(() => {
  const fetchData = async () => {
    const response = await fetch('/api/dashboard')
    setDashboardData(await response.json())
  }
  fetchData()
}, [])
```

## 🚀 Building for Production

### Create Optimized Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Connect your Git repo to Netlify
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
npm run dev -- --port 3000
```

### Clear Cache
```bash
rm -rf node_modules
npm install
npm run dev
```

### Build Errors
```bash
npm run type-check
npm run lint
```

## 📚 Key Technologies

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Recharts** - Charts
- **Vite** - Build tool
- **React Router** - Routing
- **Lucide React** - Icons

## 🎯 Next Steps

1. **Replace Mock Data**: Connect to real backend
2. **Add Authentication**: Implement Supabase auth
3. **Set Up Database**: Create tables for users, meals, workouts
4. **Integrate AI**: Connect OpenAI API
5. **Add Image Upload**: Implement photo food analysis
6. **Deploy**: Push to production

## 💡 Tips

- Use Chrome DevTools for responsive design testing
- Check `src/utils/mockData.ts` to see sample data
- Modify component colors in `tailwind.config.js`
- Add new pages by creating file in `src/pages/` and adding route in `App.tsx`
- Reuse components like `GlassCard`, `Button`, `CircularProgress`

## 📞 Support

- Check files in `src/` for implementation examples
- Read component prop types in TypeScript files
- Mock data shows expected data structure
- Use Tailwind docs for styling questions

---

**Happy coding! 🎉**
