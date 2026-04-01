import { MapPin, Phone, Shield } from "lucide-react"

const steps = [
  {
    icon: MapPin,
    title: "Find Safe Places",
    description: "Locate nearby police stations, hospitals, and safe zones on the map",
  },
  {
    icon: Phone,
    title: "Get Quick Help",
    description: "Access emergency numbers and connect with support services instantly",
  },
  {
    icon: Shield,
    title: "Stay Prepared",
    description: "Learn self-defense techniques and safety tips to protect yourself",
  },
]

export function HowItWorks() {
  return (
    <section className="py-24 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
            How SafeHer Works
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Simple, reliable, and always accessible - your safety companion
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-border" />
              )}
              
              <div className="relative bg-card rounded-3xl p-8 border border-border text-center shadow-lg">
                {/* Step number */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shadow-lg">
                  {index + 1}
                </div>
                
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mx-auto mt-4 mb-6">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
                
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Safety Highlights */}
        <div className="mt-20 bg-gradient-to-r from-primary to-accent rounded-3xl p-8 sm:p-12 text-primary-foreground">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4 text-balance">
              Safety Awareness Matters
            </h3>
            <p className="text-primary-foreground/80 text-lg leading-relaxed text-pretty">
              Being aware of your surroundings and having quick access to help can make all the difference. 
              SafeHer puts safety resources at your fingertips, so you can feel confident and protected wherever you go.
            </p>
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-primary-foreground/10 rounded-2xl p-4">
                <div className="text-3xl font-bold">24/7</div>
                <div className="text-sm text-primary-foreground/70">Available</div>
              </div>
              <div className="bg-primary-foreground/10 rounded-2xl p-4">
                <div className="text-3xl font-bold">100+</div>
                <div className="text-sm text-primary-foreground/70">Safe Locations</div>
              </div>
              <div className="bg-primary-foreground/10 rounded-2xl p-4">
                <div className="text-3xl font-bold">15+</div>
                <div className="text-sm text-primary-foreground/70">NGOs Listed</div>
              </div>
              <div className="bg-primary-foreground/10 rounded-2xl p-4">
                <div className="text-3xl font-bold">Free</div>
                <div className="text-sm text-primary-foreground/70">Always</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
