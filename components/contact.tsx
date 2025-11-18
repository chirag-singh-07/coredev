'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    business: '',
    service: '',
    budget: '',
    message: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  return (
    <section className="py-24 px-4 relative overflow-hidden bg-gradient-to-b from-background to-primary/10">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-3xl opacity-20" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-balance">
            Ready to Start?
          </h2>
          <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
            Let&apos;s discuss your project and bring your ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact info */}
          <div>
            <h3 className="text-2xl font-semibold mb-8">Get in Touch</h3>
            
            <div className="space-y-6">
              <div>
                <p className="text-foreground/60 text-sm mb-2">Email</p>
                <a href="mailto:hello@coredev.io" className="text-lg font-medium hover:text-primary transition-colors">
                  hello@coredev.io
                </a>
              </div>

              <div>
                <p className="text-foreground/60 text-sm mb-2">Phone</p>
                <a href="tel:+1234567890" className="text-lg font-medium hover:text-primary transition-colors">
                  +1 (234) 567-890
                </a>
              </div>

              <div>
                <p className="text-foreground/60 text-sm mb-2">WhatsApp</p>
                <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="text-lg font-medium hover:text-primary transition-colors">
                  Chat with us
                </a>
              </div>

              <div className="pt-6 border-t border-primary/20">
                <p className="text-foreground/60 text-sm mb-4">Follow Us</p>
                <div className="flex gap-4">
                  {['Twitter', 'LinkedIn', 'GitHub'].map((social) => (
                    <a key={social} href="#" className="p-2 rounded-lg border border-primary/30 hover:border-primary/60 hover:bg-primary/10 transition-all">
                      <span className="text-sm text-primary">{social}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-primary/30 bg-input text-foreground placeholder-foreground/50 focus:border-primary/60 focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            />

            <input
              type="text"
              name="business"
              placeholder="Business Name"
              value={formData.business}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-primary/30 bg-input text-foreground placeholder-foreground/50 focus:border-primary/60 focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            />

            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-primary/30 bg-input text-foreground focus:border-primary/60 focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            >
              <option value="">Select a service</option>
              <option value="web">Web Development</option>
              <option value="mobile">Mobile App</option>
              <option value="ecommerce">E-commerce</option>
              <option value="design">UI/UX Design</option>
              <option value="other">Other</option>
            </select>

            <input
              type="text"
              name="budget"
              placeholder="Budget Range"
              value={formData.budget}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-primary/30 bg-input text-foreground placeholder-foreground/50 focus:border-primary/60 focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            />

            <textarea
              name="message"
              placeholder="Tell us about your project"
              value={formData.message}
              onChange={handleChange}
              required
              rows={4}
              className="w-full px-4 py-3 rounded-lg border border-primary/30 bg-input text-foreground placeholder-foreground/50 focus:border-primary/60 focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
            />

            <Button 
              type="submit"
              className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/50 py-3"
            >
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
