"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Download, Share2, X } from "lucide-react"

type SOSStep = "trigger" | "tracking" | "report"

export function SOSEmergencyFlow() {
  const [isOpen, setIsOpen] = useState(false)
  const [step, setStep] = useState<SOSStep>("trigger")

  const handleTriggerSOS = () => {
    setStep("tracking")
  }

  const handleNextStep = () => {
    if (step === "tracking") {
      setStep("report")
    }
  }

  const handleClose = () => {
    setIsOpen(false)
    setStep("trigger")
  }

  if (!isOpen) {
    return (
      <div className="fixed bottom-24 right-6 z-40">
        <Button
          onClick={() => setIsOpen(true)}
          className="rounded-xl h-12 px-6 bg-destructive hover:bg-destructive/90 text-white font-semibold shadow-lg"
        >
          <AlertTriangle className="w-5 h-5 mr-2" />
          Trigger SOS
        </Button>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-2xl shadow-2xl border border-border w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-lg font-bold text-foreground">Emergency SOS</h2>
          <button
            onClick={handleClose}
            className="p-1 rounded-full hover:bg-muted transition-colors"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {step === "trigger" && (
            <div className="text-center space-y-6">
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-foreground">Emergency Assistance</h3>
                <p className="text-sm text-muted-foreground">
                  Activate SOS to alert emergency services and share your location
                </p>
              </div>

              {/* Large SOS Button */}
              <button
                onClick={handleTriggerSOS}
                className="mx-auto flex items-center justify-center w-32 h-32 rounded-full bg-destructive hover:bg-destructive/90 text-white font-bold text-4xl shadow-lg transition-transform hover:scale-105 active:scale-95"
              >
                SOS
              </button>

              <div className="space-y-3 text-left">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-destructive/10">
                  <div className="w-5 h-5 rounded-full bg-destructive mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-foreground font-medium">Location sharing will be activated</p>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-xl bg-destructive/10">
                  <div className="w-5 h-5 rounded-full bg-destructive mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-foreground font-medium">Audio recording will start</p>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-xl bg-destructive/10">
                  <div className="w-5 h-5 rounded-full bg-destructive mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-foreground font-medium">Emergency contacts will be alerted</p>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={handleClose}
                  className="flex-1 rounded-xl"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleTriggerSOS}
                  className="flex-1 rounded-xl bg-destructive hover:bg-destructive/90"
                >
                  Activate SOS
                </Button>
              </div>
            </div>
          )}

          {step === "tracking" && (
            <div className="space-y-6">
              <div className="space-y-2 text-center">
                <h3 className="text-xl font-bold text-foreground">SOS Activated</h3>
                <p className="text-sm text-muted-foreground">Your location is being shared in real-time</p>
              </div>

              {/* Status Indicators */}
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-xl bg-green-500/10 border border-green-500/30">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-sm font-medium text-green-700">Location sharing active</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-green-500/10 border border-green-500/30">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-sm font-medium text-green-700">Audio recording active</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-green-500/10 border border-green-500/30">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-sm font-medium text-green-700">Alert sent to emergency contacts</span>
                  </div>
                </div>
              </div>

              {/* Live Map Placeholder */}
              <div className="w-full h-40 bg-muted rounded-xl flex items-center justify-center border border-border">
                <div className="text-center">
                  <div className="text-4xl mb-2">📍</div>
                  <p className="text-sm text-muted-foreground">Live location tracking</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date().toLocaleTimeString()}
                  </p>
                </div>
              </div>

              <Button
                onClick={handleNextStep}
                className="w-full rounded-xl"
              >
                View Incident Report
              </Button>
            </div>
          )}

          {step === "report" && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-foreground">Incident Report</h3>
                <p className="text-xs text-muted-foreground">Generated by SafeHer App</p>
              </div>

              {/* Report Card */}
              <div className="p-4 rounded-xl bg-muted border border-border space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">Date</p>
                    <p className="text-sm font-semibold text-foreground">30 March 2026</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">Time</p>
                    <p className="text-sm font-semibold text-foreground">{new Date().toLocaleTimeString()}</p>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground font-medium">Location</p>
                  <p className="text-sm font-semibold text-foreground">23.2599° N, 77.4126° E</p>
                  <p className="text-xs text-muted-foreground mt-1">Near MANIT, Bhopal, MP</p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground font-medium">Victim Details</p>
                  <p className="text-sm font-semibold text-foreground">From Profile</p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground font-medium">Incident Type</p>
                  <p className="text-sm font-semibold text-foreground">SOS Emergency Triggered</p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground font-medium">Evidence</p>
                  <p className="text-sm font-semibold text-foreground">Audio/Video recording attached</p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground font-medium">GPS Track</p>
                  <p className="text-sm font-semibold text-foreground text-primary hover:underline cursor-pointer">
                    View Map Link
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => {}}
                  className="flex-1 rounded-xl"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
                <Button
                  onClick={() => {}}
                  className="flex-1 rounded-xl"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>

              <Button
                variant="outline"
                onClick={handleClose}
                className="w-full rounded-xl"
              >
                Close
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
