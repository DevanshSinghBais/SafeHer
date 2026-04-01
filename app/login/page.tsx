"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Shield, ArrowRight, CheckCircle } from "lucide-react"

type LoginStep = "phone" | "otp" | "profile" | "success"

export default function LoginPage() {
  const [step, setStep] = useState<LoginStep>("phone")
  const [phone, setPhone] = useState("")
  const [otp, setOtp] = useState("")
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    emergencyContact: "",
  })

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (phone.length === 10) {
      setStep("otp")
    }
  }

  const handleOTPSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (otp.length === 6) {
      setStep("profile")
    }
  }

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStep("success")
  }

  const handleSkip = () => {
    setStep("success")
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-3 mb-12">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
            <Shield className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="text-2xl font-bold text-foreground">SafeHer</span>
        </Link>

        {/* Phone Number Step */}
        {step === "phone" && (
          <div className="bg-card rounded-3xl p-8 border border-border shadow-lg">
            <h1 className="text-3xl font-bold text-foreground mb-2">Welcome</h1>
            <p className="text-muted-foreground mb-8">Enter your phone number to get started</p>

            <form onSubmit={handlePhoneSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">
                  Phone Number
                </label>
                <div className="flex gap-2">
                  <div className="w-14 px-3 py-3 rounded-xl bg-muted border-0 text-foreground flex items-center">
                    <span className="text-sm font-medium">+91</span>
                  </div>
                  <input
                    type="tel"
                    inputMode="numeric"
                    placeholder="10-digit number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    maxLength={10}
                    className="flex-1 px-4 py-3 rounded-xl bg-muted border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-2">We&apos;ll send you an OTP for verification</p>
              </div>

              <Button 
                type="submit"
                disabled={phone.length !== 10}
                className="w-full rounded-xl h-12 text-base"
              >
                Send OTP
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-card text-muted-foreground">or</span>
                </div>
              </div>

              <Link href="/">
                <Button variant="outline" className="w-full rounded-xl h-12 text-base">
                  Continue as Guest
                </Button>
              </Link>
            </form>

            <p className="text-xs text-muted-foreground text-center mt-6">
              By continuing, you agree to our Terms of Service and Privacy Policy
            </p>
          </div>
        )}

        {/* OTP Step */}
        {step === "otp" && (
          <div className="bg-card rounded-3xl p-8 border border-border shadow-lg">
            <h1 className="text-3xl font-bold text-foreground mb-2">Verify OTP</h1>
            <p className="text-muted-foreground mb-2">We sent an OTP to +91 {phone.slice(0, 5)}****</p>
            <button 
              onClick={() => setStep("phone")}
              className="text-primary hover:underline text-sm font-medium mb-8"
            >
              Change number
            </button>

            <form onSubmit={handleOTPSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">
                  Enter OTP
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="000000"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  maxLength={6}
                  className="w-full px-4 py-3 rounded-xl bg-muted border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-center text-2xl tracking-widest"
                />
                <p className="text-xs text-muted-foreground mt-2">Demo: Enter any 6 digits</p>
              </div>

              <Button 
                type="submit"
                disabled={otp.length !== 6}
                className="w-full rounded-xl h-12 text-base"
              >
                Verify
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>

              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  Didn&apos;t receive? <button className="text-primary hover:underline font-medium">Resend</button>
                </p>
              </div>
            </form>
          </div>
        )}

        {/* Profile Setup Step */}
        {step === "profile" && (
          <div className="bg-card rounded-3xl p-8 border border-border shadow-lg">
            <h1 className="text-3xl font-bold text-foreground mb-2">Create Profile</h1>
            <p className="text-muted-foreground mb-8">Help us know you better (optional)</p>

            <form onSubmit={handleProfileSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-muted border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-muted border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Emergency Contact Number
                </label>
                <input
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  value={profile.emergencyContact}
                  onChange={(e) => setProfile({ ...profile, emergencyContact: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-muted border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <Button 
                type="submit"
                className="w-full rounded-xl h-12 text-base"
              >
                Continue
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>

              <Button 
                type="button"
                variant="outline"
                onClick={handleSkip}
                className="w-full rounded-xl h-12 text-base"
              >
                Skip for Now
              </Button>
            </form>

            <p className="text-xs text-muted-foreground text-center mt-6">
              You can update this information anytime in your profile settings
            </p>
          </div>
        )}

        {/* Success Step */}
        {step === "success" && (
          <div className="bg-card rounded-3xl p-8 border border-border shadow-lg text-center">
            <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>

            <h1 className="text-3xl font-bold text-foreground mb-2">Welcome to SafeHer!</h1>
            <p className="text-muted-foreground mb-8">
              Your account is ready. You now have access to all safety resources.
            </p>

            <div className="bg-green-50 rounded-2xl p-4 mb-8 border border-green-200">
              <p className="text-green-800 font-medium text-sm">
                ✓ Location sharing enabled
              </p>
              <p className="text-green-800 font-medium text-sm">
                ✓ Emergency SOS ready
              </p>
              <p className="text-green-800 font-medium text-sm">
                ✓ AI support available
              </p>
            </div>

            <Link href="/">
              <Button className="w-full rounded-xl h-12 text-base mb-3">
                Explore SafeHer
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>

            <Link href="/map">
              <Button variant="outline" className="w-full rounded-xl h-12 text-base">
                View Safety Map
              </Button>
            </Link>
          </div>
        )}
      </div>
    </main>
  )
}
