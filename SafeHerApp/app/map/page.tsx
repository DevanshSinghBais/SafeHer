"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { FloatingChatbot } from "@/components/floating-chatbot"
import { Button } from "@/components/ui/button"
import { 
  MapPin, 
  Shield, 
  Hospital, 
  Navigation, 
  Search,
  X,
  Phone
} from "lucide-react"
import { cn } from "@/lib/utils"

type FilterType = "all" | "police" | "hospital" | "safezone"

const safeLocations = [
  {
    id: 1,
    name: "TT Nagar Police Station",
    type: "police",
    address: "TT Nagar, Bhopal",
    phone: "0755-2661100",
  },
  {
    id: 2,
    name: "Habibganj Police Station",
    type: "police",
    address: "Habibganj, Bhopal",
    phone: "0755-2975100",
  },
  {
    id: 3,
    name: "AIIMS Bhopal",
    type: "hospital",
    address: "Saket Nagar, Bhopal",
    phone: "0755-2672355",
  },
  {
    id: 4,
    name: "Hamidia Hospital",
    type: "hospital",
    address: "Royal Market, Bhopal",
    phone: "0755-2540222",
  },
  {
    id: 5,
    name: "Women Helpdesk - MP Nagar",
    type: "safezone",
    address: "MP Nagar Zone 1, Bhopal",
    phone: "1091",
  },
  {
    id: 6,
    name: "One Stop Centre",
    type: "safezone",
    address: "Shivaji Nagar, Bhopal",
    phone: "181",
  },
  {
    id: 7,
    name: "Kamla Nehru Hospital",
    type: "hospital",
    address: "Sultania Road, Bhopal",
    phone: "0755-2540100",
  },
  {
    id: 8,
    name: "Kolar Police Station",
    type: "police",
    address: "Kolar Road, Bhopal",
    phone: "0755-2493100",
  },
]

const filters: { value: FilterType; label: string; icon: typeof MapPin; color: string }[] = [
  { value: "all", label: "All", icon: MapPin, color: "bg-primary" },
  { value: "police", label: "Police", icon: Shield, color: "bg-blue-500" },
  { value: "hospital", label: "Hospitals", icon: Hospital, color: "bg-red-500" },
  { value: "safezone", label: "Safe Zones", icon: Navigation, color: "bg-green-500" },
]

export default function MapPage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedLocation, setSelectedLocation] = useState<typeof safeLocations[0] | null>(null)

  const filteredLocations = safeLocations.filter((loc) => {
    const matchesFilter = activeFilter === "all" || loc.type === activeFilter
    const matchesSearch = loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         loc.address.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "police": return <Shield className="w-4 h-4" />
      case "hospital": return <Hospital className="w-4 h-4" />
      case "safezone": return <Navigation className="w-4 h-4" />
      default: return <MapPin className="w-4 h-4" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "police": return "bg-blue-500"
      case "hospital": return "bg-red-500"
      case "safezone": return "bg-green-500"
      default: return "bg-primary"
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-16 h-screen flex flex-col lg:flex-row">
        {/* Sidebar */}
        <div className="lg:w-96 bg-card border-r border-border flex flex-col h-full lg:h-auto overflow-hidden">
          {/* Header */}
          <div className="p-4 border-b border-border">
            <h1 className="text-xl font-bold text-foreground mb-4">Safety Map</h1>
            
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search locations..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-muted border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            
            {/* Filters */}
            <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
              {filters.map((filter) => (
                <button
                  key={filter.value}
                  onClick={() => setActiveFilter(filter.value)}
                  className={cn(
                    "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                    activeFilter === filter.value
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  )}
                >
                  <filter.icon className="w-3.5 h-3.5" />
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
          
          {/* Find Safe Places Button */}
          <div className="p-4 border-b border-border">
            <Button className="w-full rounded-xl h-12 text-base">
              <Navigation className="w-5 h-5 mr-2" />
              Find Safe Places Near Me
            </Button>
          </div>
          
          {/* Locations List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {filteredLocations.map((location) => (
              <button
                key={location.id}
                onClick={() => setSelectedLocation(location)}
                className={cn(
                  "w-full text-left p-4 rounded-2xl border transition-all",
                  selectedLocation?.id === location.id
                    ? "bg-primary/10 border-primary"
                    : "bg-card border-border hover:bg-muted"
                )}
              >
                <div className="flex items-start gap-3">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0",
                    getTypeColor(location.type)
                  )}>
                    {getTypeIcon(location.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-foreground truncate">{location.name}</h3>
                    <p className="text-sm text-muted-foreground truncate">{location.address}</p>
                    <a
                      href={`tel:${location.phone}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 mt-1 text-sm text-primary hover:underline"
                    >
                      <Phone className="w-3 h-3" />
                      {location.phone}
                    </a>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
        
        {/* Map */}
        <div className="flex-1 relative">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117669.49028648803!2d77.35074!3d23.2599!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c428f8fd68fbd%3A0x2155716d572d4f8!2sBhopal%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1709654321000!5m2!1sen!2sin"
            className="absolute inset-0 w-full h-full"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Bhopal Safety Map"
          />
          
          {/* Selected Location Card */}
          {selectedLocation && (
            <div className="absolute bottom-6 left-6 right-6 lg:left-auto lg:right-6 lg:w-80 bg-card rounded-2xl shadow-2xl border border-border p-4">
              <button
                onClick={() => setSelectedLocation(null)}
                className="absolute top-3 right-3 p-1 rounded-full hover:bg-muted"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
              <div className="flex items-start gap-3">
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center text-white flex-shrink-0",
                  getTypeColor(selectedLocation.type)
                )}>
                  {getTypeIcon(selectedLocation.type)}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{selectedLocation.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedLocation.address}</p>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <a href={`tel:${selectedLocation.phone}`} className="flex-1">
                  <Button className="w-full rounded-xl">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </Button>
                </a>
                <Button variant="outline" className="rounded-xl">
                  <Navigation className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
      
      <FloatingChatbot />
    </main>
  )
}
