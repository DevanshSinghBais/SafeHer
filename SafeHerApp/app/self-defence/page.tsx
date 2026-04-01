"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FloatingChatbot } from "@/components/floating-chatbot"
import { FadeIn, StaggerContainer, StaggerItem, HoverLift } from "@/components/motion-wrapper"
import { motion } from "framer-motion"
import { 
  Shield, 
  Eye,
  Volume2,
  Footprints,
  Hand,
  Target,
  Zap,
  AlertTriangle,
  CheckCircle
} from "lucide-react"

const techniques = [
  {
    icon: Eye,
    title: "Stay Aware",
    description: "Always be aware of your surroundings. Avoid distractions like phones when walking alone.",
    steps: [
      "Keep your head up and scan the area",
      "Make eye contact with people around you",
      "Trust your instincts - if something feels wrong, leave",
      "Identify exits and safe spots in any location",
    ],
  },
  {
    icon: Volume2,
    title: "Use Your Voice",
    description: "Your voice is your first line of defense. A loud, assertive voice can deter attackers.",
    steps: [
      "Practice yelling 'No!' or 'Stop!' loudly",
      "Attract attention by shouting 'Fire!' or 'Help!'",
      "Be firm and assertive in your tone",
      "Don't be afraid to make a scene if threatened",
    ],
  },
  {
    icon: Hand,
    title: "Palm Strike",
    description: "An effective strike using the heel of your palm. Easier and safer than punching.",
    steps: [
      "Keep your fingers bent and palm open",
      "Aim for the nose, chin, or throat",
      "Strike with the heel of your palm",
      "Use your body weight behind the strike",
    ],
  },
  {
    icon: Target,
    title: "Target Vulnerable Areas",
    description: "Know the most effective areas to strike when defending yourself.",
    steps: [
      "Eyes - even a finger poke can disable",
      "Nose - strike upward with palm heel",
      "Throat - a quick jab can stop an attacker",
      "Groin - kick or knee strike",
      "Knees - stomp or kick from the side",
    ],
  },
  {
    icon: Footprints,
    title: "Escape & Run",
    description: "The best defense is to escape. Create distance and run to safety.",
    steps: [
      "After striking, immediately create distance",
      "Run towards crowded areas or open shops",
      "Keep running until you reach safety",
      "Call for help immediately when safe",
    ],
  },
  {
    icon: Zap,
    title: "Break Free from Grabs",
    description: "Techniques to escape common holds and grabs effectively.",
    steps: [
      "Wrist grab: Rotate toward the thumb and pull",
      "Bear hug from behind: Stomp instep, elbow ribs",
      "Choke hold: Tuck chin, turn into attacker",
      "Hair grab: Hold their hand, turn and strike",
    ],
  },
]

const safetyTips = [
  "Share your location with trusted contacts when traveling",
  "Keep emergency numbers on speed dial",
  "Carry a personal safety alarm or whistle",
  "Park in well-lit areas and check surroundings before exiting",
  "Vary your daily routes and avoid predictable patterns",
  "Keep your phone charged when going out",
  "Trust your instincts - they're often right",
  "Take a self-defense class for hands-on training",
]

export default function SelfDefencePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <FadeIn className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Shield className="w-4 h-4" />
              Self Defence Training
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
              Learn to Protect Yourself
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Basic self-defense techniques and safety tips that everyone should know
            </p>
          </FadeIn>

          {/* Important Notice */}
          <FadeIn delay={0.1}>
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-6 mb-12 flex items-start gap-4">
              <AlertTriangle className="w-6 h-6 text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-foreground">Important</h3>
                <p className="text-muted-foreground text-sm mt-1">
                  These techniques are for educational purposes. For proper training, we recommend joining 
                  a self-defense class with a certified instructor. Your safety is the priority - when in 
                  doubt, escape and call for help.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Techniques Grid */}
          <section className="mb-16">
            <FadeIn>
              <h2 className="text-2xl font-bold text-foreground mb-8">
                Self-Defense Techniques
              </h2>
            </FadeIn>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {techniques.map((technique) => (
                <StaggerItem key={technique.title}>
                  <HoverLift>
                    <div className="bg-card rounded-3xl p-6 border border-border h-full">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mb-4">
                        <technique.icon className="w-7 h-7 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        {technique.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4">
                        {technique.description}
                      </p>
                      <ul className="space-y-2">
                        {technique.steps.map((step, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm">
                            <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 text-xs font-medium mt-0.5">
                              {index + 1}
                            </span>
                            <span className="text-foreground">{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </HoverLift>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>

          {/* Safety Tips */}
          <section className="mb-16">
            <FadeIn>
              <h2 className="text-2xl font-bold text-foreground mb-8">
                Daily Safety Tips
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="bg-gradient-to-r from-primary to-accent rounded-3xl p-8 text-primary-foreground">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {safetyTips.map((tip, index) => (
                    <motion.div 
                      key={index} 
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05, duration: 0.4 }}
                    >
                      <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <span className="text-primary-foreground/90">{tip}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </section>

          {/* Video Section */}
          <section>
            <FadeIn>
              <h2 className="text-2xl font-bold text-foreground mb-8">
                Watch & Learn
              </h2>
            </FadeIn>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <StaggerItem>
                <HoverLift>
                  <div className="bg-card rounded-2xl overflow-hidden border border-border">
                    <div className="aspect-video">
                      <iframe
                        src="https://www.youtube.com/embed/T7aNSRoDCmg"
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        title="Basic Self Defense Moves"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-foreground">Basic Self Defense Moves</h3>
                      <p className="text-sm text-muted-foreground mt-1">Essential techniques for beginners</p>
                    </div>
                  </div>
                </HoverLift>
              </StaggerItem>
              <StaggerItem>
                <HoverLift>
                  <div className="bg-card rounded-2xl overflow-hidden border border-border">
                    <div className="aspect-video">
                      <iframe
                        src="https://www.youtube.com/embed/Gx3_x6RyMvE"
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        title="Women Safety Tips"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-foreground">Women Safety Tips</h3>
                      <p className="text-sm text-muted-foreground mt-1">Practical advice for everyday safety</p>
                    </div>
                  </div>
                </HoverLift>
              </StaggerItem>
            </StaggerContainer>
          </section>
        </div>
      </div>
      
      <Footer />
      <FloatingChatbot />
    </main>
  )
}
