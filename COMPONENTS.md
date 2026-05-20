# GainAI - Components Documentation

## Core Components

### Button

A versatile button component with multiple variants and sizes.

**Props:**
```typescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
}
```

**Usage:**
```tsx
import { Button } from '@/components'

// Primary button
<Button>Click me</Button>

// Secondary button
<Button variant='secondary'>Secondary</Button>

// Outline button
<Button variant='outline'>Outline</Button>

// Different sizes
<Button size='sm'>Small</Button>
<Button size='md'>Medium</Button>
<Button size='lg'>Large</Button>

// Loading state
<Button isLoading={true}>Loading...</Button>

// With custom className
<Button className='w-full'>Full width</Button>
```

---

### GlassCard

A glass-morphism card component with blur effect and translucent background.

**Props:**
```typescript
interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean
}
```

**Usage:**
```tsx
import { GlassCard } from '@/components'

// Basic card
<GlassCard>
  <h3>Card Title</h3>
  <p>Card content</p>
</GlassCard>

// Hoverable card
<GlassCard hoverable>
  <h3>Clickable Card</h3>
</GlassCard>

// With custom styling
<GlassCard className='p-8 bg-blue-500/10'>
  Content
</GlassCard>
```

---

### CircularProgress

An animated circular progress indicator with optional label and value.

**Props:**
```typescript
interface CircularProgressProps {
  percentage: number       // 0-100
  size?: 'sm' | 'md' | 'lg'
  label?: string
  value?: string | number
  color?: string
}
```

**Usage:**
```tsx
import { CircularProgress } from '@/components'

// Basic progress
<CircularProgress percentage={65} />

// With label and value
<CircularProgress
  percentage={65}
  size='lg'
  value='1.8L'
  label='of 3L'
/>

// Custom color (SVG URL or ID)
<CircularProgress
  percentage={80}
  color='url(#customGradient)'
/>
```

---

### Navigation

Main navigation bar for landing page with responsive menu.

**Features:**
- Fixed position at top
- Glass-morphism effect
- Mobile hamburger menu
- Social login buttons
- Responsive design

**Usage:**
```tsx
import { Navigation } from '@/components'

// Just include in landing page
<Navigation />
```

**Navigation Links:**
- Features (#features)
- Pricing (#pricing)
- Testimonials (#testimonials)
- FAQ (#faq)

---

### DashboardNav

Sidebar navigation for dashboard pages with mobile support.

**Features:**
- Fixed sidebar on desktop
- Mobile hamburger menu
- Icon + text labels
- Active state highlighting
- Quick settings access

**Usage:**
```tsx
import { DashboardNav } from '@/components'

// Include in dashboard page
<div className='md:ml-64'>
  <DashboardNav />
  {/* Page content */}
</div>
```

**Navigation Items:**
- Dashboard (📊)
- Nutrition (🍎)
- Hydration (💧)
- Workouts (💪)
- Progress (📈)
- AI Coach (🤖)
- Check-in (✅)
- Settings (⚙️)

---

### Footer

Footer component with links, company info, and social media.

**Features:**
- 4-column layout on desktop
- Responsive stacking on mobile
- Social media icons
- Links sections
- Copyright notice

**Usage:**
```tsx
import { Footer } from '@/components'

// Include at bottom of pages
<Footer />
```

---

## Utility Components

### cn() - Class Name Merger

Merge Tailwind CSS classes with conflict resolution.

**Usage:**
```tsx
import { cn } from '@/utils/cn'

const buttonClass = cn(
  'px-4 py-2 rounded-lg',
  isActive && 'bg-blue-500 text-white',
  className
)
```

---

## Component Patterns

### Card Layout
```tsx
<GlassCard className='p-6'>
  <h3 className='text-white font-semibold mb-4'>Title</h3>
  <p className='text-slate-300'>Content</p>
</GlassCard>
```

### Button Group
```tsx
<div className='flex gap-4'>
  <Button>Primary</Button>
  <Button variant='secondary'>Secondary</Button>
</div>
```

### Form Input
```tsx
<div>
  <label className='block text-slate-400 text-sm mb-2'>Label</label>
  <input
    type='text'
    className='w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
  />
</div>
```

### Progress Section
```tsx
<div>
  <div className='flex justify-between items-center mb-2'>
    <span className='text-slate-300'>Label</span>
    <span className='text-white font-bold'>80%</span>
  </div>
  <div className='h-2 bg-slate-700 rounded-full overflow-hidden'>
    <div className='h-full bg-gradient-to-r from-blue-500 to-purple-600' style={{ width: '80%' }} />
  </div>
</div>
```

---

## Styling Patterns

### Gradients
```tsx
// Text gradient
className='gradient-text'

// Button gradient
className='gradient-button'

// Custom gradient
className='bg-gradient-to-r from-blue-500 to-purple-600'
```

### Glass Effect
```tsx
// Component glass effect
className='glass'

// Dark glass effect
className='glass-dark'

// Custom glass
className='bg-white/75 backdrop-blur-glass border border-white/20 rounded-lg'
```

### Hover States
```tsx
// Scale on hover
className='hover-scale'

// Custom hover
className='hover:bg-slate-800 transition-smooth'
```

### Responsive Classes
```tsx
className='
  w-full
  md:w-1/2
  lg:w-1/3
  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
'
```

---

## Color Palette Usage

### Primary Colors
```tsx
// Blue
className='text-blue-500 bg-blue-500/10 border-blue-500/30'

// Purple
className='text-purple-600 bg-purple-600/10 border-purple-500/30'

// Gradient
className='gradient-text' // Uses primary gradient
```

### Status Colors
```tsx
// Success
className='text-green-400 bg-green-500/10'

// Warning
className='text-orange-400 bg-orange-500/10'

// Error
className='text-red-400 bg-red-500/10'

// Info
className='text-blue-400 bg-blue-500/10'
```

### Neutral Colors
```tsx
// Slate variants
className='text-slate-300'  // Light text
className='text-slate-400'  // Secondary text
className='bg-slate-800'    // Dark background
className='bg-slate-700'    // Lighter dark bg
```

---

## Animation Classes

### Built-in Animations
```tsx
className='animate-fadeIn'      // Fade in
className='animate-slideUp'     // Slide up
className='animate-slideInRight' // Slide in from right
className='animate-pulse'       // Pulsing animation
```

### Transitions
```tsx
className='transition-smooth'   // Smooth transition
className='duration-300'        // 300ms duration
className='ease-out'            // Easing function
```

---

## Responsive Design

### Breakpoints
- **Mobile:** 320px - 640px (default)
- **Tablet:** 641px - 1024px (md: prefix)
- **Desktop:** 1025px+ (lg: prefix)

### Example
```tsx
className='
  block md:hidden         // Show on mobile only
  hidden md:block         // Hide on mobile
  w-full md:w-1/2 lg:w-1/3
  grid-cols-1 md:grid-cols-2 lg:grid-cols-3
'
```

---

## Common Patterns

### Loading State
```tsx
const [isLoading, setIsLoading] = useState(false)

<Button isLoading={isLoading} onClick={handleClick}>
  Submit
</Button>
```

### Toggle Switch
```tsx
<button
  onClick={() => setEnabled(!enabled)}
  className={`relative w-14 h-8 rounded-full transition-all ${
    enabled ? 'bg-blue-600' : 'bg-slate-700'
  }`}
>
  <div
    className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${
      enabled ? 'right-1' : 'left-1'
    }`}
  />
</button>
```

### Accordion
```tsx
{items.map((item) => (
  <div key={item.id}>
    <button onClick={() => setExpanded(expanded === item.id ? null : item.id)}>
      {item.title}
    </button>
    {expanded === item.id && <p>{item.content}</p>}
  </div>
))}
```

---

## Tips & Best Practices

1. **Use GlassCard for all card layouts** - Maintains consistent design
2. **Use Button for all actions** - Consistent styling and behavior
3. **Use cn() utility** - For dynamic class management
4. **Use gradient-text class** - For highlighted text
5. **Keep spacing consistent** - Use multiples of 8px (4, 8, 12, 16, 24, 32)
6. **Use responsive classes** - Always design mobile-first
7. **Test hover states** - All interactive elements should have hover feedback
8. **Use semantic HTML** - Proper heading hierarchy and structure
9. **Accessibility** - Include alt text, labels, and ARIA attributes
10. **Performance** - Avoid unnecessary re-renders with React.memo

---

## Component Tree

```
App
├── Landing
│   ├── Navigation
│   ├── Hero Section
│   ├── Features (GlassCards)
│   ├── Testimonials (GlassCards)
│   ├── Pricing (GlassCards with Buttons)
│   ├── FAQ
│   └── Footer
├── SignIn
│   └── GlassCard with Form and Buttons
├── SignUp
│   └── GlassCard with Form and Buttons
├── Dashboard
│   ├── DashboardNav
│   ├── Stat Cards (GlassCard)
│   ├── Charts
│   └── Quick Actions (Buttons)
├── Nutrition/Water/Workouts/Progress/Coach/CheckIn/Settings
│   ├── DashboardNav
│   └── Page-specific content
└── Footer
```

---

## Export All Components

All components are exported from `src/components/index.ts` for easy importing:

```tsx
import {
  Button,
  GlassCard,
  CircularProgress,
  Navigation,
  DashboardNav,
  Footer
} from '@/components'
```
