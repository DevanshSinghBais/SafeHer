"use client"

import Link from "next/link"
import { Shield, MapPin, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-muted" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-3xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
            <Shield className="w-4 h-4" />
            {t.hero.badge}
          </div>

          {/* Main heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
            {t.hero.title}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              {t.hero.titleHighlight}
            </span>
          </h1>

          {/* Subheading */}
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            {t.hero.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/map">
              <Button size="lg" className="rounded-2xl px-8 text-lg h-14 shadow-lg shadow-primary/25">
                <MapPin className="w-5 h-5 mr-2" />
                {t.hero.openMap}
              </Button>
            </Link>
            <Link href="/resources">
              <Button size="lg" variant="outline" className="rounded-2xl px-8 text-lg h-14">
                <Sparkles className="w-5 h-5 mr-2" />
                {t.hero.findHelp}
              </Button>
            </Link>
          </div>

          {/* Trust indicator */}
          <p className="mt-8 text-sm text-muted-foreground">
            {t.hero.trustedBy}
          </p>
        </div>

        {/* Map Preview Card */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="bg-card rounded-3xl shadow-2xl border border-border overflow-hidden">
            <div className="p-4 border-b border-border flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <span className="text-sm text-muted-foreground">{t.hero.safetyMap}</span>
            </div>
            <div className="relative h-64 sm:h-80">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117669.49028648803!2d77.35aborto!3d23.2599!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c428f8fd68fbd%3A0x2155716d572d4f8!2sBhopal%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1709654321000!5m2!1sen!2sin"
                className="absolute inset-0 w-full h-full"
                style={{ border: 0, filter: "saturate(0.8) contrast(1.1)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Bhopal Safety Map"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4">
                <Link href="/map">
                  <Button className="w-full rounded-xl shadow-lg">
                    Explore Full Map
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Floating cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
          <div className="bg-card rounded-2xl p-6 shadow-lg border border-border">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6 text-blue-500" />
            </div>
            <h3 className="font-semibold text-foreground">Safe Places</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Police stations, hospitals, safe zones
            </p>
          </div>
          <div className="bg-card rounded-2xl p-6 shadow-lg border border-border">
            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-green-500" />
            </div>
            <h3 className="font-semibold text-foreground">24/7 Support</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Emergency helplines & NGO contacts
            </p>
          </div>
          <div className="bg-card rounded-2xl p-6 shadow-lg border border-border">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground">Learn & Prepare</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Self-defense tips & safety guidance
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
