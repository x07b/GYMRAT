import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, CheckCircle, Star, ArrowRight } from 'lucide-react'
import { Navigation, Footer, Button, GlassCard } from '@/components'
import { mockTestimonials, pricingPlans, faqs } from '@/utils/mockData'

const features = [
  { icon: '🍎', title: 'Nutrition Tracking', desc: 'AI-powered calorie and macro tracking' },
  { icon: '💧', title: 'Hydration Monitor', desc: 'Stay hydrated with smart reminders' },
  { icon: '💪', title: 'Workout Logging', desc: 'Track exercises, sets, and progress' },
  { icon: '📈', title: 'Progress Analytics', desc: 'Visual insights and trends' },
  { icon: '🤖', title: 'AI Coach', desc: 'Get personalized recommendations' },
  { icon: '📸', title: 'Photo Analysis', desc: 'Scan meals for instant nutrition' },
]

export function Landing() {
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null)

  return (
    <div className='min-h-screen bg-background'>
      <Navigation />

      {/* Hero Section */}
      <section className='pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
            {/* Content */}
            <div className='animate-fadeIn'>
              <h1 className='text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6'>
                Transform <span className='gradient-text'>Your Body</span> with AI
              </h1>
              <p className='text-xl text-text-secondary mb-8 leading-relaxed'>
                Track calories, hydration, workouts, and progress with your personal AI coach. Designed for skinny guys who want to gain muscle and build a healthier life.
              </p>
              <div className='flex flex-col sm:flex-row gap-4 mb-12'>
                <Link to='/signup'>
                  <Button size='lg' className='w-full sm:w-auto'>
                    Get Started Free <ArrowRight className='ml-2' size={20} />
                  </Button>
                </Link>
                <button className='px-8 py-4 rounded-lg border-2 border-blue-500 text-blue-500 font-semibold hover:bg-blue-50 transition-smooth w-full sm:w-auto'>
                  Watch Demo
                </button>
              </div>

              {/* Stats */}
              <div className='grid grid-cols-3 gap-4'>
                {[
                  { value: '50K+', label: 'Users' },
                  { value: '4.9★', label: 'Rating' },
                  { value: '10M+', label: 'Meals Logged' },
                ].map((stat, i) => (
                  <div key={i} className='text-center'>
                    <p className='text-2xl font-bold gradient-text'>{stat.value}</p>
                    <p className='text-text-secondary text-sm'>{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Image */}
            <div className='relative animate-slideUp'>
              <div className='aspect-video bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 rounded-2xl shadow-2xl flex items-center justify-center text-6xl'>
                📱💻
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id='features' className='py-20 px-4 sm:px-6 lg:px-8 bg-slate-50'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl sm:text-5xl font-bold mb-4'>Powerful Features</h2>
            <p className='text-xl text-text-secondary'>Everything you need to achieve your fitness goals</p>
          </div>

          <div className='grid-responsive'>
            {features.map((feature, i) => (
              <GlassCard
                key={i}
                className='text-center hover:shadow-lg'
                hoverable
              >
                <div className='text-5xl mb-4'>{feature.icon}</div>
                <h3 className='text-xl font-semibold mb-2'>{feature.title}</h3>
                <p className='text-text-secondary'>{feature.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Analytics Section */}
      <section className='py-20 px-4 sm:px-6 lg:px-8'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
            <div>
              <h2 className='text-4xl font-bold mb-6'>Detailed Analytics</h2>
              <p className='text-lg text-text-secondary mb-8'>
                Watch your progress with beautiful charts and insights. Track weight, calories, macros, and workouts all in one place.
              </p>
              <ul className='space-y-4'>
                {[
                  'Real-time nutrition tracking',
                  'Progress photo comparisons',
                  'Weekly and monthly summaries',
                  'Personalized insights',
                ].map((item, i) => (
                  <div key={i} className='flex items-center gap-3'>
                    <CheckCircle className='text-green-500' size={24} />
                    <span className='text-lg'>{item}</span>
                  </div>
                ))}
              </ul>
            </div>
            <div className='bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 rounded-2xl aspect-square flex items-center justify-center text-6xl shadow-lg'>
              📊
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id='testimonials' className='py-20 px-4 sm:px-6 lg:px-8 bg-slate-50'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl sm:text-5xl font-bold mb-4'>Loved by Users</h2>
            <p className='text-xl text-text-secondary'>See what people are saying about their transformation</p>
          </div>

          <div className='grid-responsive'>
            {mockTestimonials.map((testimonial) => (
              <GlassCard key={testimonial.id}>
                <div className='flex gap-4 mb-4'>
                  <span className='text-4xl'>{testimonial.image}</span>
                  <div>
                    <p className='font-semibold'>{testimonial.name}</p>
                    <p className='text-sm text-text-secondary'>{testimonial.role}</p>
                  </div>
                </div>
                <p className='text-text-secondary mb-4'>"{testimonial.quote}"</p>
                <div className='flex gap-1'>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className='fill-yellow-400 text-yellow-400' />
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id='pricing' className='py-20 px-4 sm:px-6 lg:px-8'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl sm:text-5xl font-bold mb-4'>Simple Pricing</h2>
            <p className='text-xl text-text-secondary'>Choose the plan that works for you</p>
          </div>

          <div className='grid-responsive'>
            {pricingPlans.map((plan) => (
              <GlassCard
                key={plan.id}
                className={plan.highlighted ? 'border-2 border-blue-500 lg:scale-105 shadow-xl' : ''}
              >
                {plan.highlighted && (
                  <div className='text-xs font-semibold text-white bg-gradient-to-r from-blue-500 to-purple-600 px-3 py-1 rounded-full inline-block mb-4'>
                    Most Popular
                  </div>
                )}
                <h3 className='text-2xl font-bold mb-2'>{plan.name}</h3>
                <p className='text-text-secondary mb-4 text-sm'>{plan.description}</p>
                <div className='mb-6'>
                  <span className='text-4xl font-bold'>${plan.price}</span>
                  {plan.period && <span className='text-text-secondary ml-2'>{plan.period}</span>}
                </div>
                <Button
                  variant={plan.highlighted ? 'primary' : 'outline'}
                  className='w-full mb-8'
                >
                  {plan.cta}
                </Button>
                <ul className='space-y-3'>
                  {plan.features.map((feature, i) => (
                    <li key={i} className='flex items-center gap-2 text-sm'>
                      <CheckCircle size={16} className='text-green-500 flex-shrink-0' />
                      {feature}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id='faq' className='py-20 px-4 sm:px-6 lg:px-8 bg-slate-50'>
        <div className='max-w-4xl mx-auto'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl sm:text-5xl font-bold mb-4'>Frequently Asked</h2>
            <p className='text-xl text-text-secondary'>Have questions? We have answers</p>
          </div>

          <div className='space-y-4'>
            {faqs.map((faq) => (
              <GlassCard
                key={faq.id}
                className='cursor-pointer'
                onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
              >
                <div className='flex items-center justify-between'>
                  <h3 className='font-semibold text-lg'>{faq.question}</h3>
                  <ChevronDown
                    size={24}
                    className={`transition-transform ${expandedFaq === faq.id ? 'rotate-180' : ''}`}
                  />
                </div>
                {expandedFaq === faq.id && (
                  <p className='text-text-secondary mt-4'>{faq.answer}</p>
                )}
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='py-20 px-4 sm:px-6 lg:px-8'>
        <div className='max-w-4xl mx-auto text-center'>
          <h2 className='text-4xl sm:text-5xl font-bold mb-6'>
            Ready to Transform Your Body?
          </h2>
          <p className='text-xl text-text-secondary mb-8'>
            Join thousands of users who are already gaining muscle and building healthier lives.
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center'>
            <Link to='/signup'>
              <Button size='lg'>Get Started Now</Button>
            </Link>
            <a href='#' className='px-8 py-4 rounded-lg border-2 border-slate-300 font-semibold hover:bg-slate-50 transition-smooth'>
              Schedule Demo
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
