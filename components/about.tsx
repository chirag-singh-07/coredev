export default function About() {
  const values = [
    { icon: '🚀', title: 'Fast Delivery', desc: 'Quick turnaround without compromising quality' },
    { icon: '🎨', title: 'Stunning UI/UX', desc: 'Beautiful interfaces that users love' },
    { icon: '💻', title: 'Clean Code', desc: 'Maintainable, scalable, and documented' },
    { icon: '🔒', title: 'Secure & Scalable', desc: 'Enterprise-grade security and performance' },
  ]

  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-accent/10 rounded-full blur-3xl opacity-40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              About CoreDev
            </h2>
            <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
              CoreDev is a premium development agency specializing in custom websites, mobile apps, brand identity, and digital transformation. We combine creativity with technology to build products that users love.
            </p>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Our team of experienced developers, designers, and strategists work collaboratively with clients to deliver exceptional results that drive business growth.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {values.map((value, idx) => (
              <div key={idx} className="p-6 rounded-xl border border-primary/20 bg-card/50 backdrop-blur-sm hover:border-primary/60 transition-all">
                <div className="text-4xl mb-3">{value.icon}</div>
                <h3 className="font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-foreground/60">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
