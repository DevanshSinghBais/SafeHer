"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FloatingChatbot } from "@/components/floating-chatbot"
import { FadeIn, StaggerContainer, StaggerItem, HoverLift } from "@/components/motion-wrapper"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { 
  Heart,
  Users,
  Eye,
  Handshake,
  CheckCircle
} from "lucide-react"

const allyPrinciples = [
  {
    icon: Heart,
    title: "Respect & Dignity",
    description: "Treat everyone with respect regardless of gender, recognizing their inherent dignity and equal worth as human beings.",
    color: "bg-pink-500",
  },
  {
    icon: Users,
    title: "Listen & Believe",
    description: "Listen to women's experiences and believe their stories. Validation and support are the first steps toward healing.",
    color: "bg-purple-500",
  },
  {
    icon: Handshake,
    title: "Support & Empower",
    description: "Actively support women's choices and decisions. Empower them to make their own choices and lead their own lives.",
    color: "bg-blue-500",
  },
  {
    icon: Eye,
    title: "Speak Up",
    description: "Challenge harmful behaviors and attitudes. Speak up when you witness wrongdoing, even when it's uncomfortable.",
    color: "bg-green-500",
  },
]

const interventionSteps = [
  {
    number: "1",
    title: "Assess Safety",
    description: "Evaluate the situation to ensure your intervention won't cause more harm or escalate the situation."
  },
  {
    number: "2",
    title: "Distract",
    description: "Create a distraction to interrupt the harmful behavior. Ask for directions, spill something, or redirect attention."
  },
  {
    number: "3",
    title: "Delegate",
    description: "Involve others. Sometimes bystanders feel more confident intervening together than alone."
  },
  {
    number: "4",
    title: "Delay",
    description: "Check in with the person after the incident. Follow up to show support and offer resources."
  },
  {
    number: "5",
    title: "Direct",
    description: "If safe, directly tell the person their behavior is inappropriate and unacceptable."
  },
]

const whyItMatters = [
  "Violence against women cannot end unless men are involved in changing harmful attitudes and social norms.",
  "Allies create a culture where disrespect is not tolerated and women feel safe and supported.",
  "Bystander intervention can prevent harassment and assault before it happens.",
  "Communities are stronger when everyone works together toward gender equality.",
  "Being an ally means modeling respectful behavior for future generations.",
]

export default function BeAnAllyPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <FadeIn className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Be an Ally
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-6">
              Creating safer communities requires everyone. Learn how you can support women and be part of positive change.
            </p>
            <div className="w-16 h-1 bg-gradient-to-r from-primary to-accent rounded-full mx-auto"></div>
          </FadeIn>

          {/* Key Quote */}
          <FadeIn delay={0.1}>
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-3xl p-8 sm:p-12 mb-16 border border-primary/20">
              <p className="text-xl sm:text-2xl font-semibold text-foreground italic text-center">
                &ldquo;Violence against women cannot end unless men are involved in changing harmful attitudes and social norms.&rdquo;
              </p>
              <p className="text-center text-muted-foreground mt-4">
                — MenEngage Alliance
              </p>
            </div>
          </FadeIn>

          {/* Ally Principles */}
          <section className="mb-16">
            <FadeIn>
              <h2 className="text-3xl font-bold text-foreground mb-10 text-center">
                Core Principles of Being an Ally
              </h2>
            </FadeIn>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {allyPrinciples.map((principle) => (
                <StaggerItem key={principle.title}>
                  <HoverLift>
                    <div className="bg-card rounded-2xl p-8 border border-border h-full">
                      <div className={`w-14 h-14 ${principle.color} rounded-xl flex items-center justify-center mb-4`}>
                        <principle.icon className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">{principle.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{principle.description}</p>
                    </div>
                  </HoverLift>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>

          {/* Responsible Citizenship */}
          <section className="mb-16">
            <FadeIn>
              <h2 className="text-3xl font-bold text-foreground mb-10 text-center">
                Respect & Responsible Citizenship
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <HoverLift>
                <div className="bg-card rounded-3xl p-8 sm:p-12 border border-border">
                  <div className="space-y-6">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1, duration: 0.5 }}
                    >
                      <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2">
                        <CheckCircle className="w-6 h-6 text-green-500" />
                        Consent is Key
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Always ask for and respect consent in all interactions. Consent is clear, enthusiastic, and can be withdrawn at any time. Never assume someone wants something based on their appearance, past behavior, or relationship to you.
                      </p>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2, duration: 0.5 }}
                    >
                      <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2">
                        <CheckCircle className="w-6 h-6 text-green-500" />
                        Communication Matters
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Listen actively and communicate honestly. Ask questions, clarify expectations, and create space for open dialogue. Good communication prevents misunderstandings and builds trust.
                      </p>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3, duration: 0.5 }}
                    >
                      <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2">
                        <CheckCircle className="w-6 h-6 text-green-500" />
                        Gender Equality
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Challenge gender stereotypes and advocate for equal opportunities. Women deserve the same respect, opportunities, and safety as everyone else. Support their ambitions and leadership.
                      </p>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4, duration: 0.5 }}
                    >
                      <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2">
                        <CheckCircle className="w-6 h-6 text-green-500" />
                        Accountability
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Hold yourself and others accountable for harmful behavior. Apologize sincerely when you make mistakes and commit to doing better. Growth comes from accountability.
                      </p>
                    </motion.div>
                  </div>
                </div>
              </HoverLift>
            </FadeIn>
          </section>

          {/* Safe Bystander Intervention */}
          <section className="mb-16">
            <FadeIn>
              <h2 className="text-3xl font-bold text-foreground mb-10 text-center">
                Safe Bystander Intervention
              </h2>
              <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
                Witnessing harassment or unsafe behavior? Here are practical ways you can help without putting yourself at risk.
              </p>
            </FadeIn>
            <StaggerContainer className="space-y-4">
              {interventionSteps.map((step) => (
                <StaggerItem key={step.number}>
                  <HoverLift>
                    <div className="bg-card rounded-2xl p-6 border border-border flex gap-6">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-lg font-bold text-primary">{step.number}</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                        <p className="text-muted-foreground">{step.description}</p>
                      </div>
                    </div>
                  </HoverLift>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>

          {/* Why It Matters */}
          <section className="mb-16">
            <FadeIn>
              <h2 className="text-3xl font-bold text-foreground mb-10 text-center">
                Why This Matters
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl p-8 sm:p-12 border border-primary/20">
                <ul className="space-y-4">
                  {whyItMatters.map((point, index) => (
                    <motion.li 
                      key={index} 
                      className="flex items-start gap-4"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, duration: 0.4 }}
                    >
                      <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 mt-1 text-sm font-semibold">
                        ✓
                      </div>
                      <p className="text-foreground leading-relaxed">{point}</p>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </section>

          {/* Call to Action */}
          <section className="text-center">
            <FadeIn>
              <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Be an Ally?</h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Start today. Every action counts. Every voice matters. Together, we can create a safer, more respectful world for everyone.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a 
                  href="/contact-support"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button className="rounded-xl px-8 py-6 text-base h-auto">
                    <Heart className="w-5 h-5 mr-2" />
                    Get Support Resources
                  </Button>
                </motion.a>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  <Button variant="outline" className="rounded-xl px-8 py-6 text-base h-auto">
                    <Users className="w-5 h-5 mr-2" />
                    Share with Others
                  </Button>
                </motion.div>
              </div>
            </FadeIn>
          </section>
        </div>
      </div>
      
      <Footer />
      <FloatingChatbot />
    </main>
  )
}
