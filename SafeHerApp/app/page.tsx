import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/landing/hero-section"
import { HowItWorks } from "@/components/landing/how-it-works"
import { Footer } from "@/components/footer"
import { FloatingChatbot } from "@/components/floating-chatbot"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <HowItWorks />
      <Footer />
      <FloatingChatbot />
    </main>
  )
}
