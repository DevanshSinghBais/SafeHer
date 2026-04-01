"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FloatingChatbot } from "@/components/floating-chatbot"
import { FadeIn, StaggerContainer, StaggerItem, HoverLift } from "@/components/motion-wrapper"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { 
  Phone, 
  Mail, 
  MapPin,
  Send,
  CheckCircle,
  Shield,
  Heart,
  Hospital,
  AlertTriangle,
  ExternalLink,
  Scale
} from "lucide-react"

const emergencyNumbers = [
  { 
    name: "Women Helpline", 
    number: "1091", 
    description: "24/7 support for women in distress",
    icon: Phone, 
    color: "bg-pink-500",
    priority: true 
  },
  { 
    name: "Emergency", 
    number: "112", 
    description: "Universal emergency number",
    icon: AlertTriangle, 
    color: "bg-red-500",
    priority: true 
  },
  { 
    name: "Police", 
    number: "100", 
    description: "Local police emergency",
    icon: Shield, 
    color: "bg-blue-500",
    priority: false 
  },
  { 
    name: "Ambulance", 
    number: "102", 
    description: "Medical emergency services",
    icon: Hospital, 
    color: "bg-green-500",
    priority: false 
  },
  { 
    name: "Domestic Abuse", 
    number: "181", 
    description: "Support for domestic violence victims",
    icon: Heart, 
    color: "bg-purple-500",
    priority: false 
  },
  { 
    name: "Cyber Crime", 
    number: "1930", 
    description: "Report online crimes and fraud",
    icon: Shield, 
    color: "bg-teal-500",
    priority: false 
  },
]

const ngos = [
  {
    name: "Sakhi One Stop Centre",
    description: "24/7 support for women facing violence. Provides medical, legal, and psychological assistance.",
    address: "District Hospital Campus, Shivaji Nagar, Bhopal",
    phone: "181",
    website: "#",
  },
  {
    name: "Muskaan Foundation",
    description: "Working for women empowerment and child rights in Madhya Pradesh since 1998.",
    address: "E-7/81, Arera Colony, Bhopal",
    phone: "0755-4223344",
    website: "#",
  },
  {
    name: "Mahila Chetna Manch",
    description: "Focused on women rights, domestic violence prevention, and legal awareness programs.",
    address: "MP Nagar Zone 2, Bhopal",
    phone: "0755-2765432",
    website: "#",
  },
  {
    name: "Vishakha NGO",
    description: "Providing shelter, counseling, and rehabilitation services for women in distress.",
    address: "Kolar Road, Bhopal",
    phone: "0755-2891234",
    website: "#",
  },
]

const legalHelp = [
  {
    name: "District Legal Services Authority",
    description: "Free legal aid and advice for women. Assistance in filing cases and court representation.",
    address: "District Court Complex, Bhopal",
    phone: "0755-2550201",
  },
  {
    name: "Women Cell - High Court",
    description: "Legal guidance and support for women related cases. Free consultation available.",
    address: "MP High Court, Bhopal",
    phone: "0755-2660100",
  },
  {
    name: "National Commission for Women",
    description: "Handles complaints related to women rights violations. Online complaint facility available.",
    address: "Delhi (Helpline available nationally)",
    phone: "7827-170-170",
  },
]

const hospitals = [
  {
    name: "AIIMS Bhopal",
    address: "Saket Nagar, Bhopal",
    phone: "0755-2672355",
    emergency: true,
  },
  {
    name: "Hamidia Hospital",
    address: "Royal Market, Bhopal",
    phone: "0755-2540222",
    emergency: true,
  },
  {
    name: "Kamla Nehru Hospital",
    address: "Sultania Road, Bhopal",
    phone: "0755-2540100",
    emergency: true,
  },
  {
    name: "Bansal Hospital",
    address: "C Sector, Shahpura, Bhopal",
    phone: "0755-4086000",
    emergency: true,
  },
]

export default function ContactSupportPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setIsSubmitted(true)
    setIsSubmitting(false)
  }

  const priorityContacts = emergencyNumbers.filter(c => c.priority)
  const otherContacts = emergencyNumbers.filter(c => !c.priority)

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <FadeIn className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
              Contact & Support
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              All support in one place. Emergency numbers, resources, and help whenever you need it.
            </p>
          </FadeIn>

          {/* Priority Emergency Numbers */}
          <section className="mb-16">
            <FadeIn>
              <h2 className="text-2xl font-bold text-foreground mb-6">Priority Emergency Numbers</h2>
            </FadeIn>
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {priorityContacts.map((contact) => (
                <StaggerItem key={contact.number}>
                  <motion.a
                    href={`tel:${contact.number}`}
                    className="block bg-gradient-to-r from-primary to-accent rounded-3xl p-6 text-primary-foreground group"
                    whileHover={{ scale: 1.02, boxShadow: "0 20px 40px -10px rgba(0,0,0,0.2)" }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl bg-primary-foreground/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <contact.icon className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">{contact.name}</h3>
                        <p className="text-primary-foreground/80 text-sm">{contact.description}</p>
                        <p className="text-3xl font-bold mt-1">{contact.number}</p>
                      </div>
                    </div>
                  </motion.a>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>

          {/* Other Helplines */}
          <section className="mb-16">
            <FadeIn>
              <h2 className="text-2xl font-bold text-foreground mb-6">Other Helplines</h2>
            </FadeIn>
            <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {otherContacts.map((contact) => (
                <StaggerItem key={contact.number}>
                  <HoverLift>
                    <a
                      href={`tel:${contact.number}`}
                      className="block bg-card rounded-2xl p-5 border border-border text-center group"
                    >
                      <div className={`w-12 h-12 ${contact.color} rounded-xl flex items-center justify-center mx-auto mb-3 text-white group-hover:scale-110 transition-transform`}>
                        <contact.icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-medium text-foreground text-sm">{contact.name}</h3>
                      <p className="text-2xl font-bold text-primary mt-1">{contact.number}</p>
                    </a>
                  </HoverLift>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Contact Form */}
            <section>
              <FadeIn>
                <HoverLift>
                  <div className="bg-card rounded-3xl p-8 border border-border">
                    <h2 className="text-2xl font-bold text-foreground mb-6">Send a Message</h2>
                    
                    {isSubmitted ? (
                      <motion.div 
                        className="text-center py-12"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4 }}
                      >
                        <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                          <CheckCircle className="w-8 h-8 text-green-500" />
                        </div>
                        <h3 className="text-xl font-semibold text-foreground mb-2">Message Sent!</h3>
                        <p className="text-muted-foreground">
                          We&apos;ve received your message and will get back to you soon.
                        </p>
                        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                          <Button 
                            onClick={() => {
                              setIsSubmitted(false)
                              setFormData({ name: "", email: "", phone: "", message: "" })
                            }}
                            variant="outline"
                            className="mt-6 rounded-xl"
                          >
                            Send Another Message
                          </Button>
                        </motion.div>
                      </motion.div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Your Name
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-muted border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                            placeholder="Enter your name"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Email Address
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-muted border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                            placeholder="your@email.com"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Phone Number (Optional)
                          </label>
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-muted border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                            placeholder="+91 XXXXX XXXXX"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Your Message
                          </label>
                          <textarea
                            required
                            rows={4}
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-muted border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                            placeholder="How can we help you?"
                          />
                        </div>
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Button 
                            type="submit" 
                            disabled={isSubmitting}
                            className="w-full rounded-xl h-12 text-base"
                          >
                            {isSubmitting ? (
                              "Sending..."
                            ) : (
                              <>
                                <Send className="w-4 h-4 mr-2" />
                                Send Message
                              </>
                            )}
                          </Button>
                        </motion.div>
                      </form>
                    )}
                  </div>
                </HoverLift>
              </FadeIn>
            </section>

            {/* Contact Info */}
            <section className="space-y-6">
              <FadeIn delay={0.1}>
                <HoverLift>
                  <div className="bg-card rounded-3xl p-8 border border-border">
                    <h2 className="text-2xl font-bold text-foreground mb-6">Get in Touch</h2>
                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Phone className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-medium text-foreground">Phone</h3>
                          <p className="text-muted-foreground text-sm mt-1">Available 24/7 for emergencies</p>
                          <a href="tel:1091" className="text-primary font-semibold hover:underline">
                            1091 (Women Helpline)
                          </a>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Mail className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-medium text-foreground">Email</h3>
                          <p className="text-muted-foreground text-sm mt-1">We respond within 24 hours</p>
                          <a href="mailto:support@safeher.app" className="text-primary font-semibold hover:underline">
                            support@safeher.app
                          </a>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-medium text-foreground">Location</h3>
                          <p className="text-muted-foreground text-sm mt-1">Our base of operations</p>
                          <p className="text-foreground">Bhopal, Madhya Pradesh, India</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </HoverLift>
              </FadeIn>

              {/* Quick Tips */}
              <FadeIn delay={0.2}>
                <HoverLift>
                  <div className="bg-muted/50 rounded-3xl p-8 border border-border">
                    <h3 className="font-semibold text-foreground mb-4">When to Call Emergency</h3>
                    <ul className="space-y-3 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>If you&apos;re in immediate physical danger</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>If you witness a crime happening</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>If someone needs urgent medical attention</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>If you&apos;re being followed or stalked</span>
                      </li>
                    </ul>
                  </div>
                </HoverLift>
              </FadeIn>
            </section>
          </div>

          {/* NGOs Section */}
          <section className="mb-16">
            <FadeIn>
              <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Heart className="w-6 h-6 text-primary" />
                NGOs & Support Organizations
              </h2>
            </FadeIn>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ngos.map((ngo) => (
                <StaggerItem key={ngo.name}>
                  <HoverLift>
                    <div className="bg-card rounded-2xl p-6 border border-border h-full">
                      <h3 className="text-lg font-semibold text-foreground mb-2">{ngo.name}</h3>
                      <p className="text-muted-foreground text-sm mb-4">{ngo.description}</p>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-2 text-muted-foreground">
                          <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          <span>{ngo.address}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-muted-foreground" />
                          <a href={`tel:${ngo.phone}`} className="text-primary hover:underline font-medium">
                            {ngo.phone}
                          </a>
                        </div>
                      </div>
                      <div className="mt-4 flex gap-2">
                        <motion.a 
                          href={`tel:${ngo.phone}`} 
                          className="flex-1"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Button className="w-full rounded-xl">
                            <Phone className="w-4 h-4 mr-2" />
                            Call Now
                          </Button>
                        </motion.a>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Button variant="outline" className="rounded-xl">
                            <ExternalLink className="w-4 h-4" />
                          </Button>
                        </motion.div>
                      </div>
                    </div>
                  </HoverLift>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>

          {/* Legal Help Section */}
          <section className="mb-16">
            <FadeIn>
              <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Scale className="w-6 h-6 text-primary" />
                Legal Help & Aid
              </h2>
            </FadeIn>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {legalHelp.map((item) => (
                <StaggerItem key={item.name}>
                  <HoverLift>
                    <div className="bg-card rounded-2xl p-6 border border-border h-full">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                        <Scale className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">{item.name}</h3>
                      <p className="text-muted-foreground text-sm mb-4">{item.description}</p>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-2 text-muted-foreground">
                          <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          <span>{item.address}</span>
                        </div>
                      </div>
                      <motion.a 
                        href={`tel:${item.phone}`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Button className="w-full rounded-xl mt-4">
                          <Phone className="w-4 h-4 mr-2" />
                          {item.phone}
                        </Button>
                      </motion.a>
                    </div>
                  </HoverLift>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>

          {/* Hospitals Section */}
          <section>
            <FadeIn>
              <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Hospital className="w-6 h-6 text-primary" />
                Hospitals with Emergency Services
              </h2>
            </FadeIn>
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {hospitals.map((hospital) => (
                <StaggerItem key={hospital.name}>
                  <HoverLift>
                    <div className="bg-card rounded-2xl p-5 border border-border h-full">
                      <div className="flex items-start justify-between mb-3">
                        <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center">
                          <Hospital className="w-5 h-5 text-red-500" />
                        </div>
                        {hospital.emergency && (
                          <span className="px-2 py-1 rounded-full bg-red-500/10 text-red-500 text-xs font-medium">
                            24/7
                          </span>
                        )}
                      </div>
                      <h3 className="font-semibold text-foreground mb-1">{hospital.name}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{hospital.address}</p>
                      <motion.a 
                        href={`tel:${hospital.phone}`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Button variant="outline" size="sm" className="w-full rounded-xl">
                          <Phone className="w-3.5 h-3.5 mr-2" />
                          {hospital.phone}
                        </Button>
                      </motion.a>
                    </div>
                  </HoverLift>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>
        </div>
      </div>
      
      <Footer />
      <FloatingChatbot />
    </main>
  )
}
