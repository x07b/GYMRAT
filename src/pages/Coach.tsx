import React, { useState } from 'react'
import { DashboardNav, GlassCard, Button } from '@/components'
import { Send, Paperclip } from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export function Coach() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hey! 👋 I\'m your AI fitness coach. I can help you with meal planning, workout advice, nutrition analysis, and more. What would you like to talk about today?',
      timestamp: new Date(Date.now() - 5 * 60000),
    },
  ])
  const [inputValue, setInputValue] = useState('')

  const quickQuestions = [
    'What should I eat today?',
    'How much protein do I need?',
    'Analyze my meal',
    'Adjust my workout',
    'Recovery tips',
    'How am I progressing?',
  ]

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages([...messages, userMessage])
    setInputValue('')

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content: 'Great question! Based on your current metrics and goals, here\'s what I recommend... Let me analyze your data and provide personalized insights.',
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, aiMessage])
    }, 1000)
  }

  return (
    <div className='min-h-screen bg-slate-900'>
      <DashboardNav />

      {/* Main Content */}
      <div className='md:ml-64 pt-20 md:pt-0 px-4 md:px-8 py-8 h-screen flex flex-col'>
        <div className='max-w-4xl w-full mx-auto flex flex-col h-full'>
          {/* Header */}
          <div className='mb-6'>
            <h1 className='text-3xl font-bold text-white mb-2'>AI Coach Chat 🤖</h1>
            <p className='text-slate-400'>Get personalized fitness and nutrition advice</p>
          </div>

          {/* Chat Area */}
          <div className='flex-1 overflow-y-auto mb-6 space-y-4 rounded-lg border border-slate-700 p-6'>
            {messages.length === 0 ? (
              <div className='flex items-center justify-center h-full text-center'>
                <div>
                  <p className='text-4xl mb-4'>🤖</p>
                  <p className='text-slate-300'>Start a conversation with your AI coach</p>
                </div>
              </div>
            ) : (
              messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <GlassCard
                    className={`max-w-xs lg:max-w-md ${
                      message.role === 'user'
                        ? 'bg-blue-600/30 border-blue-500/50'
                        : 'bg-slate-800/50 border-slate-700/50'
                    } p-4`}
                  >
                    <p className='text-white text-sm leading-relaxed'>{message.content}</p>
                    <p className='text-xs text-slate-400 mt-2'>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </GlassCard>
                </div>
              ))
            )}
          </div>

          {/* Quick Questions */}
          {messages.length <= 1 && (
            <div className='mb-6'>
              <p className='text-slate-400 text-sm mb-3'>Quick questions:</p>
              <div className='flex flex-wrap gap-2'>
                {quickQuestions.map((question, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setInputValue(question)
                      setTimeout(() => handleSendMessage(), 100)
                    }}
                    className='px-4 py-2 bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 hover:text-white rounded-lg text-sm transition-smooth'
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className='flex gap-3'>
            <button className='p-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 transition-smooth'>
              <Paperclip size={20} />
            </button>
            <input
              type='text'
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder='Ask anything about your fitness journey...'
              className='flex-1 px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500'
            />
            <button
              onClick={handleSendMessage}
              className='p-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-smooth'
            >
              <Send size={20} />
            </button>
          </div>

          {/* Footer */}
          <p className='text-xs text-slate-500 mt-4 text-center'>
            AI Coach powered by advanced analytics. Always consult with a professional for medical advice.
          </p>
        </div>
      </div>
    </div>
  )
}
