'use client'

import { Code2, Smartphone, ShoppingCart, Palette, Zap, Sparkles } from 'lucide-react'

const services = [
  {
    icon: Code2,
    title: 'Custom Website Development',
    description: 'Bespoke, high-performance websites built with modern technologies and optimized for conversions.'
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Native and cross-platform iOS & Android apps that deliver exceptional user experiences.'
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce Solutions',
    description: 'Powerful online stores with seamless checkout, payment integration, and inventory management.'
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive interfaces designed with user research and data-driven insights.'
  },
  {
    icon: Zap,
    title: 'API & Backend Development',
    description: 'Scalable backends and APIs built for performance, security, and reliability.'
  },
  {
    icon: Sparkles,
    title: 'Branding & Strategy',
    description: 'Comprehensive brand identity and digital strategy for maximum market impact.'
  },
]

export default function Services() {
  return (
    <section className="py-24 px-4 relative overflow-hidden bg-gradient-to-b from-background to-background">
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 right-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl opacity-30" />
        <div className="absolute -bottom-40 left-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl opacity-30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-balance">
            Our Services
          </h2>
          <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
            Comprehensive solutions for every aspect of your digital presence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <div 
                key={idx}
                className="group p-6 rounded-2xl border border-primary/20 bg-card/50 backdrop-blur-sm hover:border-primary/60 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 cursor-pointer"
              >
                <div className="mb-4 inline-flex p-3 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 group-hover:shadow-lg group-hover:shadow-primary/30 transition-all">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">
                  {service.title}
                </h3>
                <p className="text-foreground/70 leading-relaxed mb-4">
                  {service.description}
                </p>
                <button className="text-primary font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                  Learn more
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
