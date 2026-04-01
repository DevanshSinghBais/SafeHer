"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FloatingChatbot } from "@/components/floating-chatbot"
import { FadeIn, StaggerContainer, StaggerItem, HoverLift } from "@/components/motion-wrapper"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { 
  User,
  Phone,
  Users,
  Droplets,
  Stethoscope,
  MapPin,
  Edit3,
  Save,
  X,
  Plus,
  Shield,
  AlertTriangle,
  CheckCircle
} from "lucide-react"

interface EmergencyContact {
  id: string
  name: string
  phone: string
  relationship: string
}

interface PersonalInfo {
  name: string
  phone: string
  bloodGroup: string
  medicalInfo: string
  address: string
  emergencyContacts: EmergencyContact[]
}

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]

export default function PersonalInfoPage() {
  const [isEditing, setIsEditing] = useState(false)
  const [showSaved, setShowSaved] = useState(false)
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>({
    name: "",
    phone: "",
    bloodGroup: "",
    medicalInfo: "",
    address: "",
    emergencyContacts: [
      { id: "1", name: "", phone: "", relationship: "" }
    ]
  })

  const handleSave = () => {
    setIsEditing(false)
    setShowSaved(true)
    setTimeout(() => setShowSaved(false), 3000)
  }

  const handleCancel = () => {
    setIsEditing(false)
  }

  const addEmergencyContact = () => {
    setPersonalInfo(prev => ({
      ...prev,
      emergencyContacts: [
        ...prev.emergencyContacts,
        { id: Date.now().toString(), name: "", phone: "", relationship: "" }
      ]
    }))
  }

  const removeEmergencyContact = (id: string) => {
    if (personalInfo.emergencyContacts.length > 1) {
      setPersonalInfo(prev => ({
        ...prev,
        emergencyContacts: prev.emergencyContacts.filter(c => c.id !== id)
      }))
    }
  }

  const updateEmergencyContact = (id: string, field: keyof EmergencyContact, value: string) => {
    setPersonalInfo(prev => ({
      ...prev,
      emergencyContacts: prev.emergencyContacts.map(c => 
        c.id === id ? { ...c, [field]: value } : c
      )
    }))
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <FadeIn className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <User className="w-4 h-4" />
              Personal Information
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
              Your Profile
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Keep your emergency information up to date for quick access during critical situations.
            </p>
          </FadeIn>

          {/* Saved Notification */}
          {showSaved && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-6 bg-green-500/10 border border-green-500/30 rounded-2xl p-4 flex items-center gap-3"
            >
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
              <p className="text-green-700 dark:text-green-400 font-medium">Your information has been saved locally.</p>
            </motion.div>
          )}

          {/* Important Notice */}
          <FadeIn delay={0.1}>
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 mb-8 flex items-start gap-4">
              <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-foreground text-sm">Privacy Notice</h3>
                <p className="text-muted-foreground text-sm mt-1">
                  Your information is stored locally on this device only and is not sent to any server. 
                  This ensures your privacy while keeping your emergency details accessible.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Edit/Save Button */}
          <FadeIn delay={0.2} className="flex justify-end mb-6">
            {isEditing ? (
              <div className="flex gap-3">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    variant="outline"
                    onClick={handleCancel}
                    className="rounded-xl"
                  >
                    <X className="w-4 h-4 mr-2" />
                    Cancel
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    onClick={handleSave}
                    className="rounded-xl"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </Button>
                </motion.div>
              </div>
            ) : (
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Button
                  onClick={() => setIsEditing(true)}
                  className="rounded-xl"
                >
                  <Edit3 className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              </motion.div>
            )}
          </FadeIn>

          {/* Personal Details Card */}
          <StaggerContainer className="space-y-6">
            <StaggerItem>
              <HoverLift>
                <div className="bg-card rounded-3xl p-8 border border-border">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <User className="w-6 h-6 text-primary" />
                    </div>
                    <h2 className="text-xl font-semibold text-foreground">Basic Information</h2>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-medium text-muted-foreground mb-2">
                        Full Name
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={personalInfo.name}
                          onChange={(e) => setPersonalInfo({ ...personalInfo, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-muted border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                          placeholder="Enter your full name"
                        />
                      ) : (
                        <p className="text-foreground text-lg">
                          {personalInfo.name || <span className="text-muted-foreground italic">Not set</span>}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-medium text-muted-foreground mb-2">
                        Phone Number
                      </label>
                      {isEditing ? (
                        <input
                          type="tel"
                          value={personalInfo.phone}
                          onChange={(e) => setPersonalInfo({ ...personalInfo, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-muted border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                          placeholder="+91 XXXXX XXXXX"
                        />
                      ) : (
                        <p className="text-foreground text-lg flex items-center gap-2">
                          <Phone className="w-4 h-4 text-muted-foreground" />
                          {personalInfo.phone || <span className="text-muted-foreground italic">Not set</span>}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </HoverLift>
            </StaggerItem>

            {/* Emergency Contacts Card */}
            <StaggerItem>
              <HoverLift>
                <div className="bg-card rounded-3xl p-8 border border-border">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-pink-500/10 flex items-center justify-center">
                        <Users className="w-6 h-6 text-pink-500" />
                      </div>
                      <h2 className="text-xl font-semibold text-foreground">Emergency Contacts</h2>
                    </div>
                    {isEditing && (
                      <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={addEmergencyContact}
                          className="rounded-xl"
                        >
                          <Plus className="w-4 h-4 mr-1" />
                          Add Contact
                        </Button>
                      </motion.div>
                    )}
                  </div>
                  
                  <div className="space-y-4">
                    {personalInfo.emergencyContacts.map((contact, index) => (
                      <div 
                        key={contact.id} 
                        className={`p-5 rounded-2xl ${isEditing ? "bg-muted/50" : "bg-muted/30"} ${isEditing && personalInfo.emergencyContacts.length > 1 ? "relative" : ""}`}
                      >
                        {isEditing && personalInfo.emergencyContacts.length > 1 && (
                          <button
                            onClick={() => removeEmergencyContact(contact.id)}
                            className="absolute top-3 right-3 w-6 h-6 rounded-full bg-destructive/10 text-destructive flex items-center justify-center hover:bg-destructive/20 transition-colors"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )}
                        <p className="text-xs font-medium text-muted-foreground mb-3">Contact {index + 1}</p>
                        {isEditing ? (
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <input
                              type="text"
                              value={contact.name}
                              onChange={(e) => updateEmergencyContact(contact.id, "name", e.target.value)}
                              className="px-4 py-3 rounded-xl bg-background border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                              placeholder="Contact name"
                            />
                            <input
                              type="tel"
                              value={contact.phone}
                              onChange={(e) => updateEmergencyContact(contact.id, "phone", e.target.value)}
                              className="px-4 py-3 rounded-xl bg-background border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                              placeholder="Phone number"
                            />
                            <input
                              type="text"
                              value={contact.relationship}
                              onChange={(e) => updateEmergencyContact(contact.id, "relationship", e.target.value)}
                              className="px-4 py-3 rounded-xl bg-background border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                              placeholder="Relationship"
                            />
                          </div>
                        ) : (
                          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
                            <p className="font-medium text-foreground">
                              {contact.name || <span className="text-muted-foreground italic">Name not set</span>}
                            </p>
                            <p className="text-muted-foreground flex items-center gap-1">
                              <Phone className="w-3 h-3" />
                              {contact.phone || "Phone not set"}
                            </p>
                            <p className="text-muted-foreground text-sm">
                              {contact.relationship || "Relationship not set"}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </HoverLift>
            </StaggerItem>

            {/* Medical Information Card */}
            <StaggerItem>
              <HoverLift>
                <div className="bg-card rounded-3xl p-8 border border-border">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center">
                      <Stethoscope className="w-6 h-6 text-red-500" />
                    </div>
                    <h2 className="text-xl font-semibold text-foreground">Medical Information</h2>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Blood Group */}
                    <div>
                      <label className="block text-sm font-medium text-muted-foreground mb-2">
                        Blood Group
                      </label>
                      {isEditing ? (
                        <select
                          value={personalInfo.bloodGroup}
                          onChange={(e) => setPersonalInfo({ ...personalInfo, bloodGroup: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-muted border-0 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                        >
                          <option value="">Select blood group</option>
                          {bloodGroups.map(group => (
                            <option key={group} value={group}>{group}</option>
                          ))}
                        </select>
                      ) : (
                        <p className="text-foreground text-lg flex items-center gap-2">
                          <Droplets className="w-4 h-4 text-red-500" />
                          {personalInfo.bloodGroup || <span className="text-muted-foreground italic">Not set</span>}
                        </p>
                      )}
                    </div>

                    {/* Medical Conditions */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-muted-foreground mb-2">
                        Medical Conditions / Allergies
                      </label>
                      {isEditing ? (
                        <textarea
                          value={personalInfo.medicalInfo}
                          onChange={(e) => setPersonalInfo({ ...personalInfo, medicalInfo: e.target.value })}
                          rows={3}
                          className="w-full px-4 py-3 rounded-xl bg-muted border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                          placeholder="List any medical conditions, allergies, or medications..."
                        />
                      ) : (
                        <p className="text-foreground">
                          {personalInfo.medicalInfo || <span className="text-muted-foreground italic">No medical information added</span>}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </HoverLift>
            </StaggerItem>

            {/* Address Card */}
            <StaggerItem>
              <HoverLift>
                <div className="bg-card rounded-3xl p-8 border border-border">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-blue-500" />
                    </div>
                    <h2 className="text-xl font-semibold text-foreground">Address</h2>
                  </div>
                  
                  {isEditing ? (
                    <textarea
                      value={personalInfo.address}
                      onChange={(e) => setPersonalInfo({ ...personalInfo, address: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl bg-muted border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                      placeholder="Enter your home address..."
                    />
                  ) : (
                    <p className="text-foreground">
                      {personalInfo.address || <span className="text-muted-foreground italic">No address added</span>}
                    </p>
                  )}
                </div>
              </HoverLift>
            </StaggerItem>
          </StaggerContainer>

          {/* Quick Actions */}
          <FadeIn delay={0.4} className="mt-10">
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-3xl p-8 border border-primary/20">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-center md:text-left">
                  <h3 className="text-xl font-semibold text-foreground mb-2">Need Emergency Help?</h3>
                  <p className="text-muted-foreground">Your emergency contacts are just one tap away.</p>
                </div>
                <div className="flex gap-4">
                  <motion.a 
                    href="tel:112"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button className="rounded-xl bg-destructive hover:bg-destructive/90">
                      <Shield className="w-4 h-4 mr-2" />
                      Emergency: 112
                    </Button>
                  </motion.a>
                  <motion.a 
                    href="/contact-support"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button variant="outline" className="rounded-xl">
                      Get Support
                    </Button>
                  </motion.a>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
      
      <Footer />
      <FloatingChatbot />
    </main>
  )
}
