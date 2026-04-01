"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FloatingChatbot } from "@/components/floating-chatbot"
import { FadeIn, StaggerContainer, StaggerItem, HoverLift } from "@/components/motion-wrapper"
import { motion } from "framer-motion"
import { 
  Heart,
  Shield,
  Brain,
  Users,
  Phone,
  MapPin,
  Stethoscope,
  Wind,
  MessageCircle,
  Sparkles,
  BookOpen,
  HandHeart,
  Play,
  Quote,
  Globe,
  Youtube,
  ChevronDown
} from "lucide-react"
import { Button } from "@/components/ui/button"

type Language = "en" | "hi" | "bn" | "ta"

const translations = {
  en: {
    pageTitle: "Healing Mind & Spirit",
    pageSubtitle: "Supporting your mental well-being through trauma, recovery, and beyond. You are stronger than you know.",
    aftermathTitle: "Aftermath Support",
    aftermathSubtitle: "Immediate steps to take care of yourself after a traumatic experience. Remember, there is no right or wrong way to feel.",
    storiesTitle: "Stories of Resilience",
    storiesSubtitle: "Real stories from survivors who found strength in their journey. Their experiences remind us that recovery is possible.",
    videosTitle: "Helpful Videos",
    videosSubtitle: "Watch these supportive videos on mental health, trauma recovery, and self-care techniques.",
    mentalHealthTitle: "Mental Health Support",
    mentalHealthSubtitle: "Practical techniques and guidance for managing anxiety, fear, and trauma. Small steps lead to big changes.",
    youAreNotAlone: "You Are Not Alone",
    youAreNotAloneSubtitle: "Whatever you are going through, remember that support is always available. Your journey matters, and healing is possible.",
    getSupportNow: "Get Support Now",
    resourcesTitle: "Additional Resources",
  },
  hi: {
    pageTitle: "मन और आत्मा को ठीक करना",
    pageSubtitle: "आघात, पुनर्प्राप्ति और उससे आगे के माध्यम से आपकी मानसिक भलाई का समर्थन करना। आप अपनी सोच से अधिक मजबूत हैं।",
    aftermathTitle: "बाद का सहारा",
    aftermathSubtitle: "दर्दनाक अनुभव के बाद अपना ख्याल रखने के तत्काल कदम। याद रखें, महसूस करने का कोई सही या गलत तरीका नहीं है।",
    storiesTitle: "लचीलेपन की कहानियाँ",
    storiesSubtitle: "उन बचे लोगों की वास्तविक कहानियाँ जिन्होंने अपनी यात्रा में ताकत पाई। उनके अनुभव हमें याद दिलाते हैं कि ठीक होना संभव है।",
    videosTitle: "सहायक वीडियो",
    videosSubtitle: "मानसिक स्वास्थ्य, आघात से उबरने और आत्म-देखभाल तकनीकों पर ये सहायक वीडियो देखें।",
    mentalHealthTitle: "मानसिक स्वास्थ्य सहायता",
    mentalHealthSubtitle: "चिंता, भय और आघात के प्रबंधन के लिए व्यावहारिक तकनीकें और मार्गदर्शन। छोटे कदम बड़े बदलाव लाते हैं।",
    youAreNotAlone: "आप अकेले नहीं हैं",
    youAreNotAloneSubtitle: "आप जो भी अनुभव कर रहे हैं, याद रखें कि सहायता हमेशा उपलब्ध है। आपकी यात्रा मायने रखती है, और उपचार संभव है।",
    getSupportNow: "अभी सहायता प्राप्त करें",
    resourcesTitle: "अतिरिक्त संसाधन",
  },
  bn: {
    pageTitle: "মন ও আত্মার নিরাময়",
    pageSubtitle: "আঘাত, পুনরুদ্ধার এবং তার পরেও আপনার মানসিক সুস্থতাকে সমর্থন করা। আপনি আপনার ধারণার চেয়ে শক্তিশালী।",
    aftermathTitle: "পরবর্তী সহায়তা",
    aftermathSubtitle: "একটি আঘাতমূলক অভিজ্ঞতার পরে নিজের যত্ন নেওয়ার তাৎক্ষণিক পদক্ষেপ। মনে রাখবেন, অনুভব করার কোনও সঠিক বা ভুল উপায় নেই।",
    storiesTitle: "স্থিতিস্থাপকতার গল্প",
    storiesSubtitle: "যারা তাদের যাত্রায় শক্তি খুঁজে পেয়েছে তাদের বাস্তব গল্প। তাদের অভিজ্ঞতা আমাদের মনে করিয়ে দেয় যে পুনরুদ্ধার সম্ভব।",
    videosTitle: "সহায়ক ভিডিও",
    videosSubtitle: "মানসিক স্বাস্থ্য, আঘাত থেকে পুনরুদ্ধার এবং স্ব-যত্ন কৌশল সম্পর্কে এই সহায়ক ভিডিওগুলি দেখুন।",
    mentalHealthTitle: "মানসিক স্বাস্থ্য সহায়তা",
    mentalHealthSubtitle: "উদ্বেগ, ভয় এবং আঘাত পরিচালনার জন্য ব্যবহারিক কৌশল এবং নির্দেশিকা। ছোট পদক্ষেপ বড় পরিবর্তন আনে।",
    youAreNotAlone: "আপনি একা নন",
    youAreNotAloneSubtitle: "আপনি যা কিছুর মধ্য দিয়ে যাচ্ছেন, মনে রাখবেন যে সহায়তা সর্বদা উপলব্ধ। আপনার যাত্রা গুরুত্বপূর্ণ, এবং নিরাময় সম্ভব।",
    getSupportNow: "এখনই সহায়তা পান",
    resourcesTitle: "অতিরিক্ত সম্পদ",
  },
  ta: {
    pageTitle: "மனதையும் ஆன்மாவையும் குணப்படுத்துதல்",
    pageSubtitle: "அதிர்ச்சி, மீட்பு மற்றும் அதற்கு அப்பால் உங்கள் மன நலனை ஆதரிப்பது. நீங்கள் நினைப்பதை விட வலிமையானவர்.",
    aftermathTitle: "பின்விளைவு ஆதரவு",
    aftermathSubtitle: "ஒரு அதிர்ச்சிகரமான அனுபவத்திற்குப் பிறகு உங்களை கவனித்துக்கொள்ள உடனடி நடவடிக்கைகள். நினைவில் கொள்ளுங்கள், உணர சரியான அல்லது தவறான வழி இல்லை.",
    storiesTitle: "மீள்திறன் கதைகள்",
    storiesSubtitle: "தங்கள் பயணத்தில் வலிமையைக் கண்ட உயிர்பிழைத்தவர்களின் உண்மையான கதைகள். அவர்களின் அனுபவங்கள் மீட்பு சாத்தியம் என்பதை நமக்கு நினைவூட்டுகின்றன.",
    videosTitle: "உதவிகரமான வீடியோக்கள்",
    videosSubtitle: "மன ஆரோக்கியம், அதிர்ச்சி மீட்பு மற்றும் சுய-பாதுகாப்பு நுட்பங்கள் பற்றிய இந்த ஆதரவான வீடியோக்களைப் பாருங்கள்.",
    mentalHealthTitle: "மன ஆரோக்கிய ஆதரவு",
    mentalHealthSubtitle: "கவலை, பயம் மற்றும் அதிர்ச்சியை நிர்வகிப்பதற்கான நடைமுறை நுட்பங்கள் மற்றும் வழிகாட்டுதல். சிறிய படிகள் பெரிய மாற்றங்களுக்கு வழிவகுக்கும்.",
    youAreNotAlone: "நீங்கள் தனியாக இல்லை",
    youAreNotAloneSubtitle: "நீங்கள் என்ன கடந்து சென்றாலும், ஆதரவு எப்போதும் கிடைக்கும் என்பதை நினைவில் கொள்ளுங்கள். உங்கள் பயணம் முக்கியமானது, குணமாவது சாத்தியம்.",
    getSupportNow: "இப்போது ஆதரவைப் பெறுங்கள்",
    resourcesTitle: "கூடுதல் வளங்கள்",
  },
}

const languages = [
  { code: "en" as Language, label: "English", flag: "EN" },
  { code: "hi" as Language, label: "हिंदी", flag: "HI" },
  { code: "bn" as Language, label: "বাংলা", flag: "BN" },
  { code: "ta" as Language, label: "தமிழ்", flag: "TA" },
]

const youtubeVideos = [
  {
    id: "inpok4MKVLM",
    title: "How to Practice Emotional First Aid",
    description: "Learn about emotional hygiene and how to treat psychological injuries.",
    channel: "TED",
  },
  {
    id: "NQcYZplTXnQ",
    title: "Healing from Trauma",
    description: "Understanding trauma and the path to recovery and healing.",
    channel: "Psych2Go",
  },
  {
    id: "4-079YIasck",
    title: "Breathing Exercises for Anxiety",
    description: "Simple breathing techniques to calm your mind and reduce stress.",
    channel: "Therapy in a Nutshell",
  },
  {
    id: "30VMIEmA114",
    title: "Self-Care for Mental Health",
    description: "Practical self-care strategies for maintaining mental wellness.",
    channel: "Kati Morton",
  },
  {
    id: "tIqCHLqEppc",
    title: "Grounding Techniques for Anxiety",
    description: "Learn the 5-4-3-2-1 grounding technique and other methods.",
    channel: "Therapy in a Nutshell",
  },
  {
    id: "ZidGozDhOjg",
    title: "Building Resilience",
    description: "How to build mental strength and bounce back from adversity.",
    channel: "TEDx Talks",
  },
]

const aftermathSteps = [
  {
    icon: MapPin,
    title: "Move to Safety",
    description: "Find a secure location where you feel protected. This could be a friend's home, a public place, or a shelter.",
    color: "bg-blue-500",
  },
  {
    icon: Phone,
    title: "Contact Trusted People",
    description: "Reach out to family, friends, or support services. You don't have to face this alone.",
    color: "bg-green-500",
  },
  {
    icon: Stethoscope,
    title: "Seek Medical Help",
    description: "If needed, visit a hospital or clinic. Medical professionals can provide care and document any injuries.",
    color: "bg-pink-500",
  },
  {
    icon: Heart,
    title: "Avoid Self-Blame",
    description: "What happened is not your fault. Healing begins with self-compassion and understanding.",
    color: "bg-purple-500",
  },
  {
    icon: BookOpen,
    title: "Preserve Evidence",
    description: "If comfortable, preserve any evidence that may help later. This is entirely your choice and can be done at your own pace.",
    color: "bg-amber-500",
  },
]

const survivorStories = [
  {
    quote: "Recovery is not a straight line, but every step forward matters. Today, I am stronger than I ever thought possible.",
    name: "Priya",
    journey: "2 years of healing",
  },
  {
    quote: "Finding my voice again was the hardest part. But through support and therapy, I learned that my story has power.",
    name: "Anjali",
    journey: "3 years of recovery",
  },
  {
    quote: "I went from feeling broken to becoming an advocate. My experience, while painful, has given me purpose.",
    name: "Meera",
    journey: "5 years of growth",
  },
]

const mentalHealthTips = [
  {
    icon: Wind,
    title: "Breathing Techniques",
    description: "Practice deep breathing to manage anxiety. Inhale for 4 counts, hold for 4, exhale for 4.",
    techniques: [
      "Box breathing: 4-4-4-4 pattern",
      "Diaphragmatic breathing",
      "Alternate nostril breathing",
    ],
  },
  {
    icon: Brain,
    title: "Grounding Exercises",
    description: "Use the 5-4-3-2-1 technique: Name 5 things you see, 4 you feel, 3 you hear, 2 you smell, 1 you taste.",
    techniques: [
      "Focus on physical sensations",
      "Hold a comfort object",
      "Describe your surroundings aloud",
    ],
  },
  {
    icon: MessageCircle,
    title: "Communication & Support",
    description: "Talking helps healing. Share with trusted people at your own pace.",
    techniques: [
      "Join a support group",
      "Write in a journal",
      "Speak with a counselor",
    ],
  },
  {
    icon: Sparkles,
    title: "Professional Help",
    description: "Seeking therapy is a sign of strength, not weakness. Professionals can provide specialized support.",
    techniques: [
      "Trauma-informed therapy",
      "EMDR for trauma processing",
      "Cognitive behavioral therapy",
    ],
  },
]

const supportMessages = [
  "You are not alone in this journey.",
  "Your feelings are valid and important.",
  "Healing takes time, and that is okay.",
  "You deserve safety, dignity, and peace.",
  "Your strength is greater than you know.",
  "Recovery is possible, one day at a time.",
]

export default function SurvivalPsychologyPage() {
  const [language, setLanguage] = useState<Language>("en")
  const [langMenuOpen, setLangMenuOpen] = useState(false)
  const t = translations[language]

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Language Selector */}
          <FadeIn className="flex justify-end mb-6">
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-xl hover:bg-accent/10 transition-colors"
              >
                <Globe className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">
                  {languages.find(l => l.code === language)?.label}
                </span>
                <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${langMenuOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {langMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-xl shadow-lg overflow-hidden z-50"
                >
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code)
                        setLangMenuOpen(false)
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-accent/10 transition-colors ${
                        language === lang.code ? 'bg-primary/10' : ''
                      }`}
                    >
                      <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                        {lang.flag}
                      </span>
                      <span className="text-sm font-medium text-foreground">{lang.label}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </div>
          </FadeIn>

          {/* Hero Section */}
          <FadeIn className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Brain className="w-4 h-4" />
              Survival Psychology
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
              {t.pageTitle}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              {t.pageSubtitle}
            </p>
            <div className="w-16 h-1 bg-gradient-to-r from-primary to-accent rounded-full mx-auto mt-6"></div>
          </FadeIn>

          {/* Aftermath Support Section */}
          <section className="mb-20">
            <FadeIn>
              <h2 className="text-3xl font-bold text-foreground mb-4 text-center">
                {t.aftermathTitle}
              </h2>
              <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
                {t.aftermathSubtitle}
              </p>
            </FadeIn>
            
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {aftermathSteps.map((step) => (
                <StaggerItem key={step.title}>
                  <HoverLift>
                    <div className="bg-card rounded-2xl p-6 border border-border h-full">
                      <div className={`w-14 h-14 ${step.color} rounded-xl flex items-center justify-center mb-4`}>
                        <step.icon className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">{step.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                    </div>
                  </HoverLift>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>

          {/* Survivor Stories Section */}
          <section className="mb-20">
            <FadeIn>
              <h2 className="text-3xl font-bold text-foreground mb-4 text-center">
                {t.storiesTitle}
              </h2>
              <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
                {t.storiesSubtitle}
              </p>
            </FadeIn>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {survivorStories.map((story) => (
                <StaggerItem key={story.name}>
                  <HoverLift>
                    <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl p-8 border border-primary/20 h-full">
                      <Quote className="w-8 h-8 text-primary/40 mb-4" />
                      <p className="text-foreground italic leading-relaxed mb-6">
                        &ldquo;{story.quote}&rdquo;
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-primary font-semibold">{story.name[0]}</span>
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{story.name}</p>
                          <p className="text-sm text-muted-foreground">{story.journey}</p>
                        </div>
                      </div>
                    </div>
                  </HoverLift>
                </StaggerItem>
              ))}
            </StaggerContainer>

            </section>

          {/* YouTube Videos Section */}
          <section className="mb-20">
            <FadeIn>
              <div className="flex items-center justify-center gap-3 mb-4">
                <Youtube className="w-8 h-8 text-red-500" />
                <h2 className="text-3xl font-bold text-foreground text-center">
                  {t.videosTitle}
                </h2>
              </div>
              <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
                {t.videosSubtitle}
              </p>
            </FadeIn>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {youtubeVideos.map((video) => (
                <StaggerItem key={video.id}>
                  <HoverLift>
                    <div className="bg-card rounded-2xl overflow-hidden border border-border h-full">
                      <div className="relative aspect-video">
                        <iframe
                          src={`https://www.youtube.com/embed/${video.id}`}
                          title={video.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="absolute inset-0 w-full h-full"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-foreground mb-1 line-clamp-2">{video.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{video.description}</p>
                        <div className="flex items-center gap-2">
                          <Youtube className="w-4 h-4 text-red-500" />
                          <span className="text-xs text-muted-foreground">{video.channel}</span>
                        </div>
                      </div>
                    </div>
                  </HoverLift>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>

          {/* Mental Health Support Section */}
          <section className="mb-20">
            <FadeIn>
              <h2 className="text-3xl font-bold text-foreground mb-4 text-center">
                {t.mentalHealthTitle}
              </h2>
              <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
                {t.mentalHealthSubtitle}
              </p>
            </FadeIn>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mentalHealthTips.map((tip) => (
                <StaggerItem key={tip.title}>
                  <HoverLift>
                    <div className="bg-card rounded-2xl p-8 border border-border h-full">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center flex-shrink-0">
                          <tip.icon className="w-7 h-7 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-foreground">{tip.title}</h3>
                          <p className="text-muted-foreground text-sm mt-1">{tip.description}</p>
                        </div>
                      </div>
                      <ul className="space-y-2 mt-4">
                        {tip.techniques.map((technique, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></div>
                            <span className="text-foreground">{technique}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </HoverLift>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>

          {/* You Are Not Alone Section */}
          <section className="mb-16">
            <FadeIn>
              <div className="bg-gradient-to-r from-primary to-accent rounded-3xl p-10 sm:p-16 text-primary-foreground text-center">
                <HandHeart className="w-16 h-16 mx-auto mb-6 opacity-90" />
                <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                  {t.youAreNotAlone}
                </h2>
                <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-10">
                  {t.youAreNotAloneSubtitle}
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
                  {supportMessages.map((message, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, duration: 0.4 }}
                      className="bg-primary-foreground/10 rounded-xl p-4"
                    >
                      <p className="text-primary-foreground/90 text-sm font-medium">{message}</p>
                    </motion.div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.a 
                    href="/contact-support"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button 
                      variant="secondary" 
                      className="rounded-xl px-8 py-6 text-base h-auto bg-white text-primary hover:bg-white/90"
                    >
                      <Phone className="w-5 h-5 mr-2" />
                      {t.getSupportNow}
                    </Button>
                  </motion.a>
                  <motion.a 
                    href="tel:1091"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button 
                      variant="outline" 
                      className="rounded-xl px-8 py-6 text-base h-auto border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                    >
                      <Shield className="w-5 h-5 mr-2" />
                      Women Helpline: 1091
                    </Button>
                  </motion.a>
                </div>
              </div>
            </FadeIn>
          </section>

          {/* Resources Section */}
          <section>
            <FadeIn>
              <h2 className="text-3xl font-bold text-foreground mb-10 text-center">
                {t.resourcesTitle}
              </h2>
            </FadeIn>
            
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StaggerItem>
                <HoverLift>
                  <div className="bg-card rounded-2xl p-6 border border-border h-full">
                    <div className="w-12 h-12 rounded-xl bg-pink-500/10 flex items-center justify-center mb-4">
                      <Heart className="w-6 h-6 text-pink-500" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Self-Care Guide</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      Daily practices for nurturing your mental and emotional well-being.
                    </p>
                    <a href="/self-defence" className="text-primary text-sm font-medium hover:underline">
                      Learn More
                    </a>
                  </div>
                </HoverLift>
              </StaggerItem>
              <StaggerItem>
                <HoverLift>
                  <div className="bg-card rounded-2xl p-6 border border-border h-full">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4">
                      <Users className="w-6 h-6 text-blue-500" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Support Network</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      Connect with support groups and communities who understand.
                    </p>
                    <a href="/contact-support" className="text-primary text-sm font-medium hover:underline">
                      Find Support
                    </a>
                  </div>
                </HoverLift>
              </StaggerItem>
              <StaggerItem>
                <HoverLift>
                  <div className="bg-card rounded-2xl p-6 border border-border h-full">
                    <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center mb-4">
                      <Shield className="w-6 h-6 text-green-500" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Safety Planning</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      Create a personalized safety plan for yourself and loved ones.
                    </p>
                    <a href="/personal-info" className="text-primary text-sm font-medium hover:underline">
                      Get Started
                    </a>
                  </div>
                </HoverLift>
              </StaggerItem>
            </StaggerContainer>
          </section>
        </div>
      </div>
      
      <Footer />
      <FloatingChatbot />
    </main>
  )
}
