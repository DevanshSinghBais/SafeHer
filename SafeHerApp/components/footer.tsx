import Link from "next/link"
import { Shield, Phone, Mail, Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-2xl bg-primary flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">SafeHer</span>
            </Link>
            <p className="text-background/70 max-w-sm leading-relaxed">
              Your safety companion. Find safe places, access resources, 
              and get support whenever you need it.
            </p>
            <div className="mt-6 space-y-2">
              <a href="tel:112" className="flex items-center gap-2 text-background/70 hover:text-background transition-colors">
                <Phone className="w-4 h-4" />
                Emergency: 112
              </a>
              <a href="mailto:support@safeher.app" className="flex items-center gap-2 text-background/70 hover:text-background transition-colors">
                <Mail className="w-4 h-4" />
                support@safeher.app
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/map" className="text-background/70 hover:text-background transition-colors">
                  Safety Map
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-background/70 hover:text-background transition-colors">
                  Resources
                </Link>
              </li>
              <li>
                <Link href="/self-defence" className="text-background/70 hover:text-background transition-colors">
                  Self Defence
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-background/70 hover:text-background transition-colors">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Emergency */}
          <div>
            <h4 className="font-semibold mb-4">Emergency Numbers</h4>
            <ul className="space-y-3 text-background/70">
              <li className="flex items-center justify-between">
                <span>Women Helpline</span>
                <a href="tel:1091" className="hover:text-background">1091</a>
              </li>
              <li className="flex items-center justify-between">
                <span>Police</span>
                <a href="tel:100" className="hover:text-background">100</a>
              </li>
              <li className="flex items-center justify-between">
                <span>Ambulance</span>
                <a href="tel:102" className="hover:text-background">102</a>
              </li>
              <li className="flex items-center justify-between">
                <span>Domestic Abuse</span>
                <a href="tel:181" className="hover:text-background">181</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/20 text-center text-background/50 text-sm">
          <p className="flex items-center justify-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-400 fill-red-400" /> for women everywhere
          </p>
          <p className="mt-2">2024 SafeHer. Your Safety, Your Voice.</p>
        </div>
      </div>
    </footer>
  )
}
