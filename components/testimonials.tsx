'use client'

import { useState } from 'react'

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO, TechStart',
    content: 'CoreDev transformed our vision into reality. Their attention to detail and expertise is unmatched.',
    rating: 5
  },
  {
    name: 'Michael Chen',
    role: 'Founder, E-commerce Plus',
    content: 'Working with CoreDev was a game-changer. Our sales increased 150% after the website redesign.',
    rating: 5
  },
  {
    name: 'Emma Rodriguez',
    role: 'Product Manager, FinFlow',
    content: 'The team delivered an amazing mobile app on time and within budget. Highly recommended!',
    rating: 5
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -bottom-40 right-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl opacity-30" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-balance">
            What Clients Say
          </h2>
          <p className="text-xl text-foreground/60">
            Join hundreds of satisfied clients
          </p>
        </div>

        <div className="relative">
          <div className="p-8 md:p-12 rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 to-secondary/10 backdrop-blur-sm">
            <div className="flex gap-1 mb-6">
              {[...Array(testimonials[current].rating)].map((_, i) => (
                <span key={i} className="text-2xl text-primary">★</span>
              ))}
            </div>
            
            <p className="text-xl leading-relaxed mb-6 text-foreground/80">
              &quot;{testimonials[current].content}&quot;
            </p>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-lg">{testimonials[current].name}</p>
                <p className="text-foreground/60">{testimonials[current].role}</p>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                  className="p-2 rounded-full border border-primary/30 hover:border-primary/60 hover:bg-primary/10 transition-all"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button 
                  onClick={() => setCurrent((prev) => (prev + 1) % testimonials.length)}
                  className="p-2 rounded-full border border-primary/30 hover:border-primary/60 hover:bg-primary/10 transition-all"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === current 
                    ? 'bg-primary w-6' 
                    : 'bg-primary/30 hover:bg-primary/60'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
