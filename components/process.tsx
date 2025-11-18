export default function Process() {
  const steps = [
    { num: '01', title: 'Discovery', desc: 'Understanding your requirements and goals' },
    { num: '02', title: 'Planning', desc: 'Wireframes, architecture, and timelines' },
    { num: '03', title: 'Design', desc: 'UI/UX creation and visual identity' },
    { num: '04', title: 'Development', desc: 'Frontend and backend implementation' },
    { num: '05', title: 'Testing', desc: 'Quality assurance and optimization' },
    { num: '06', title: 'Launch', desc: 'Deployment and ongoing support' },
  ]

  return (
    <section className="py-24 px-4 relative overflow-hidden bg-gradient-to-b from-background to-primary/5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-balance">
            Our Process
          </h2>
          <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
            A proven methodology for delivering exceptional results
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute top-1/4 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent opacity-30" />

          <div className="grid md:grid-cols-6 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="relative">
                <div className="flex flex-col items-center">
                  {/* Circle */}
                  <div className="w-16 h-16 rounded-full border-2 border-primary bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4 relative z-10">
                    <span className="font-bold text-lg bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                      {step.num}
                    </span>
                  </div>

                  <h3 className="font-semibold text-lg mb-2 text-center">{step.title}</h3>
                  <p className="text-sm text-foreground/60 text-center">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
