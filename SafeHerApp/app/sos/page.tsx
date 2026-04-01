"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { 
  AlertTriangle,
  MapPin,
  Radio,
  Mic,
  Clock,
  CheckCircle,
  Phone,
  Share2,
  Download,
  X
} from "lucide-react"

type SOSScreen = "sos" | "tracking" | "fir"

export default function SOSPage() {
  const [currentScreen, setCurrentScreen] = useState<SOSScreen>("sos")
  const [isActive, setIsActive] = useState(false)

  const triggerSOS = () => {
    setIsActive(true)
    setCurrentScreen("tracking")
  }

  const goToFIR = () => {
    setCurrentScreen("fir")
  }

  const reset = () => {
    setIsActive(false)
    setCurrentScreen("sos")
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* SOS Screen */}
          {currentScreen === "sos" && !isActive && (
            <div className="space-y-8">
              <div className="text-center mb-12">
                <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
                  Emergency SOS
                </h1>
                <p className="text-lg text-muted-foreground">
                  In immediate danger? Activate SOS to get help quickly.
                </p>
              </div>

              <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-3xl p-12 border-2 border-destructive/20">
                <div className="flex flex-col items-center justify-center gap-8">
                  <AlertTriangle className="w-20 h-20 text-destructive animate-pulse" />
                  
                  <div className="text-center">
                    <h2 className="text-2xl font-bold text-foreground mb-2">When to Use SOS</h2>
                    <ul className="text-muted-foreground space-y-2 text-sm max-w-md">
                      <li>✓ You&apos;re in immediate physical danger</li>
                      <li>✓ You&apos;re being threatened or harassed</li>
                      <li>✓ You need immediate help from authorities</li>
                      <li>✓ You feel unsafe and need instant support</li>
                    </ul>
                  </div>

                  <Button
                    onClick={triggerSOS}
                    size="lg"
                    className="rounded-2xl px-12 py-8 text-2xl h-auto bg-destructive hover:bg-destructive/90 animate-pulse"
                  >
                    <AlertTriangle className="w-8 h-8 mr-3" />
                    ACTIVATE SOS
                  </Button>

                  <p className="text-xs text-muted-foreground max-w-md text-center">
                    By activating SOS, you will share your location, record audio, and alert emergency contacts instantly.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-card rounded-2xl p-6 border border-border text-center">
                  <Phone className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold text-foreground mb-1">Call 112</h3>
                  <p className="text-sm text-muted-foreground">Emergency services</p>
                </div>
                <div className="bg-card rounded-2xl p-6 border border-border text-center">
                  <AlertTriangle className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold text-foreground mb-1">Get Help</h3>
                  <p className="text-sm text-muted-foreground">From trusted contacts</p>
                </div>
                <div className="bg-card rounded-2xl p-6 border border-border text-center">
                  <MapPin className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold text-foreground mb-1">Share Location</h3>
                  <p className="text-sm text-muted-foreground">Real-time GPS tracking</p>
                </div>
              </div>
            </div>
          )}

          {/* Live Tracking Screen */}
          {currentScreen === "tracking" && isActive && (
            <div className="space-y-8">
              <div className="text-center">
                <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-600 px-4 py-2 rounded-full mb-4">
                  <Radio className="w-4 h-4 animate-pulse" />
                  SOS ACTIVE
                </div>
                <h1 className="text-4xl font-bold text-foreground mb-2">SOS Activated</h1>
                <p className="text-lg text-muted-foreground">Help is on the way</p>
              </div>

              {/* Map Placeholder */}
              <div className="bg-gradient-to-br from-muted to-muted/50 rounded-3xl h-80 border-2 border-border flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_1px,#e5e7eb_1px)] bg-[size:20px_20px]"></div>
                <div className="relative text-center">
                  <div className="w-12 h-12 rounded-full bg-destructive/20 flex items-center justify-center mx-auto mb-4 animate-pulse">
                    <MapPin className="w-6 h-6 text-destructive" />
                  </div>
                  <p className="text-muted-foreground">Your location is being shared</p>
                </div>
              </div>

              {/* Status Indicators */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-card rounded-2xl p-6 border border-border">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <h3 className="font-semibold text-foreground">Location Sharing</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    23.1815° N, 79.9864° E<br />
                    Bhopal, MP
                  </p>
                </div>

                <div className="bg-card rounded-2xl p-6 border border-border">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <h3 className="font-semibold text-foreground">Audio Recording</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    <Mic className="w-4 h-4 inline mr-1" />
                    Recording active
                  </p>
                </div>

                <div className="bg-card rounded-2xl p-6 border border-border">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <h3 className="font-semibold text-foreground">Alert Sent</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    <Clock className="w-4 h-4 inline mr-1" />
                    Just now
                  </p>
                </div>
              </div>

              {/* Emergency Message */}
              <div className="bg-yellow-50 rounded-2xl p-6 border border-yellow-200">
                <p className="text-yellow-800 text-center font-medium">
                  Your emergency contacts have been notified. Your location is being shared in real-time.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="tel:112" className="flex-1">
                  <Button size="lg" className="w-full rounded-2xl h-auto py-4 text-base">
                    <Phone className="w-5 h-5 mr-2" />
                    Call 112
                  </Button>
                </a>
                <Button 
                  size="lg" 
                  variant="outline" 
                  onClick={goToFIR}
                  className="flex-1 rounded-2xl h-auto py-4 text-base"
                >
                  <FileText className="w-5 h-5 mr-2" />
                  View FIR Draft
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  onClick={reset}
                  className="flex-1 rounded-2xl h-auto py-4 text-base"
                >
                  <X className="w-5 h-5 mr-2" />
                  Cancel SOS
                </Button>
              </div>
            </div>
          )}

          {/* FIR Preview Screen */}
          {currentScreen === "fir" && (
            <div className="space-y-8">
              <div className="text-center">
                <h1 className="text-4xl font-bold text-foreground mb-2">FIR Incident Report</h1>
                <p className="text-lg text-muted-foreground">Generated by SafeHer App</p>
              </div>

              <div className="bg-card rounded-3xl p-8 border border-border shadow-lg">
                <div className="space-y-6">
                  {/* Report Header */}
                  <div className="pb-6 border-b border-border">
                    <div className="flex items-center gap-2 mb-4">
                      <CheckCircle className="w-6 h-6 text-green-500" />
                      <span className="text-green-600 font-semibold">Emergency Report - SOS Triggered</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Date</p>
                        <p className="text-lg font-semibold text-foreground">March 30, 2026</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Time</p>
                        <p className="text-lg font-semibold text-foreground">11:45 PM IST</p>
                      </div>
                    </div>
                  </div>

                  {/* Location Details */}
                  <div className="pb-6 border-b border-border">
                    <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-primary" />
                      Incident Location
                    </h3>
                    <p className="text-muted-foreground mb-2">
                      Coordinates: 23.1815° N, 79.9864° E
                    </p>
                    <p className="text-foreground font-medium">
                      Near MANIT, Bhopal, Madhya Pradesh, India
                    </p>
                  </div>

                  {/* Victim Details */}
                  <div className="pb-6 border-b border-border">
                    <h3 className="text-lg font-semibold text-foreground mb-3">Victim Details</h3>
                    <div className="space-y-2 text-muted-foreground">
                      <p><span className="font-medium text-foreground">Name:</span> [From Profile]</p>
                      <p><span className="font-medium text-foreground">Age:</span> [From Profile]</p>
                      <p><span className="font-medium text-foreground">Phone:</span> [From Profile]</p>
                      <p><span className="font-medium text-foreground">Emergency Contact:</span> [From Profile]</p>
                    </div>
                  </div>

                  {/* Incident Details */}
                  <div className="pb-6 border-b border-border">
                    <h3 className="text-lg font-semibold text-foreground mb-3">Incident Details</h3>
                    <div className="space-y-2 text-muted-foreground">
                      <p><span className="font-medium text-foreground">Incident Type:</span> SOS Emergency Triggered</p>
                      <p><span className="font-medium text-foreground">Status:</span> Active</p>
                      <p><span className="font-medium text-foreground">Severity:</span> High Priority</p>
                    </div>
                  </div>

                  {/* Evidence */}
                  <div className="pb-6 border-b border-border">
                    <h3 className="text-lg font-semibold text-foreground mb-3">Evidence & Records</h3>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                        <Radio className="w-4 h-4 text-primary" />
                        <span className="text-muted-foreground">Audio Recording - safeguarded &amp; encrypted</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span className="text-muted-foreground">GPS Track - Real-time location data</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                        <Clock className="w-4 h-4 text-primary" />
                        <span className="text-muted-foreground">Timestamp - Precise incident timing</span>
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="text-xs text-muted-foreground text-center">
                    <p>This is a SafeHer-generated incident report for immediate assistance.</p>
                    <p className="mt-2">For official legal proceedings, file an FIR with your local police station.</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg"
                  variant="outline"
                  className="flex-1 rounded-2xl h-auto py-4 text-base"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download Report
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="flex-1 rounded-2xl h-auto py-4 text-base"
                >
                  <Share2 className="w-5 h-5 mr-2" />
                  Share
                </Button>
                <Button 
                  size="lg"
                  onClick={() => setCurrentScreen("tracking")}
                  className="flex-1 rounded-2xl h-auto py-4 text-base"
                >
                  Back to Tracking
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
      
      <Footer />
    </main>
  )
}

// Fix missing import
const FileText = ({ className = "" }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
    />
  </svg>
)
