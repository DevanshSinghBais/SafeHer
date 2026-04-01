"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"

export type Language = "en" | "hi" | "bn" | "ta"

export const languages = [
  { code: "en" as Language, label: "English", flag: "EN" },
  { code: "hi" as Language, label: "हिंदी", flag: "HI" },
  { code: "bn" as Language, label: "বাংলা", flag: "BN" },
  { code: "ta" as Language, label: "தமிழ்", flag: "TA" },
]

// Comprehensive translations for the entire website
export const translations = {
  en: {
    // Navbar
    nav: {
      home: "Home",
      selfDefence: "Self Defence",
      survivalPsychology: "Survival Psychology",
      personalInfo: "Personal Info",
      beAnAlly: "Be an Ally",
      contactSupport: "Contact & Support",
      login: "Login",
      emergency: "Emergency: 112",
    },
    // Hero Section
    hero: {
      badge: "Women Safety Platform",
      title: "Your Safety,",
      titleHighlight: "Your Voice",
      subtitle: "Find safe places nearby, access support resources, learn self-defense, and connect with help instantly. We are here for you.",
      openMap: "Open Map",
      findHelp: "Find Nearby Help",
      trustedBy: "Trusted by women across Bhopal, India",
      safePlaces: "Safe Places",
      safePlacesDesc: "Police stations, hospitals, safe zones",
      support247: "24/7 Support",
      support247Desc: "Emergency helplines & NGO contacts",
      learnPrepare: "Learn & Prepare",
      learnPrepareDesc: "Self-defense tips & safety guidance",
      safetyMap: "Safety Map - Bhopal, India",
      exploreMap: "Explore Full Map",
    },
    // How It Works
    howItWorks: {
      title: "How SafeHer Works",
      subtitle: "Simple, reliable, and always accessible - your safety companion",
      step1Title: "Find Safe Places",
      step1Desc: "Locate nearby police stations, hospitals, and safe zones on the map",
      step2Title: "Get Quick Help",
      step2Desc: "Access emergency numbers and connect with support services instantly",
      step3Title: "Stay Prepared",
      step3Desc: "Learn self-defense techniques and safety tips to protect yourself",
      awarenessTitle: "Safety Awareness Matters",
      awarenessDesc: "Being aware of your surroundings and having quick access to help can make all the difference. SafeHer puts safety resources at your fingertips, so you can feel confident and protected wherever you go.",
      available: "Available",
      safeLocations: "Safe Locations",
      ngosListed: "NGOs Listed",
      always: "Always",
    },
    // Footer
    footer: {
      tagline: "Your safety companion. Find safe places, access resources, and get support whenever you need it.",
      quickLinks: "Quick Links",
      safetyMap: "Safety Map",
      resources: "Resources",
      selfDefence: "Self Defence",
      contactSupport: "Contact Support",
      emergencyNumbers: "Emergency Numbers",
      womenHelpline: "Women Helpline",
      police: "Police",
      ambulance: "Ambulance",
      domesticAbuse: "Domestic Abuse",
      madeWith: "Made with",
      forWomen: "for women everywhere",
      copyright: "2024 SafeHer. Your Safety, Your Voice.",
    },
    // Self Defence Page
    selfDefence: {
      pageTitle: "Empowering Self-Defence",
      pageSubtitle: "Essential techniques and awareness skills to keep yourself safe in any situation. Knowledge is your greatest protection.",
      awarenessTitle: "Awareness & Prevention",
      awarenessSubtitle: "The best self-defence starts with awareness. Learn to recognize and avoid potentially dangerous situations.",
      techniquesTitle: "Basic Techniques",
      techniquesSubtitle: "Simple but effective moves that anyone can learn and use in emergency situations.",
      tipsTitle: "Safety Tips",
      getSupport: "Get Support",
    },
    // Be An Ally Page
    beAnAlly: {
      pageTitle: "Be an Ally",
      pageSubtitle: "Stand with women everywhere. Learn how to recognize, respond, and support those who need help.",
      recognizeTitle: "Recognize the Signs",
      recognizeSubtitle: "Learning to identify when someone may need help is the first step to being an effective ally.",
      howToHelpTitle: "How to Help",
      howToHelpSubtitle: "Practical ways you can support and assist someone who may be in distress or danger.",
      resourcesTitle: "Resources & Training",
      resourcesSubtitle: "Educational materials and programs to help you become a better ally.",
      pledgeTitle: "Take the Ally Pledge",
      pledgeSubtitle: "Commit to being part of the solution. Your support can make a real difference in someone's life.",
      pledgeButton: "I Pledge to Be an Ally",
    },
    // Contact & Support Page
    contactSupport: {
      pageTitle: "Contact & Support",
      pageSubtitle: "Get help when you need it. We are here to support you with resources, guidance, and emergency assistance.",
      emergencyTitle: "Emergency Contacts",
      emergencySubtitle: "In case of immediate danger, contact these emergency services right away.",
      ngosTitle: "NGOs & Support Organizations",
      ngosSubtitle: "These organizations provide support, counseling, and assistance for women in need.",
      reportTitle: "Report an Incident",
      reportSubtitle: "If you have witnessed or experienced an incident, you can report it here.",
      faqTitle: "Frequently Asked Questions",
      getHelpNow: "Get Help Now",
    },
    // Personal Info Page
    personalInfo: {
      pageTitle: "Personal Information",
      pageSubtitle: "Keep your important information and emergency contacts in one secure place.",
      basicInfo: "Basic Information",
      fullName: "Full Name",
      phone: "Phone Number",
      email: "Email Address",
      emergencyContacts: "Emergency Contacts",
      contactName: "Contact Name",
      relationship: "Relationship",
      addContact: "Add Contact",
      medicalInfo: "Medical Information",
      bloodGroup: "Blood Group",
      allergies: "Allergies",
      medications: "Current Medications",
      address: "Address",
      homeAddress: "Home Address",
      edit: "Edit",
      save: "Save",
      cancel: "Cancel",
      privacyNote: "Your information is stored locally on your device and is never shared without your consent.",
    },
    // Survival Psychology Page
    survivalPsychology: {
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
    // Common
    common: {
      learnMore: "Learn More",
      callNow: "Call Now",
      viewAll: "View All",
      back: "Back",
      next: "Next",
      submit: "Submit",
      close: "Close",
    },
  },
  hi: {
    // Navbar
    nav: {
      home: "होम",
      selfDefence: "आत्मरक्षा",
      survivalPsychology: "उत्तरजीविता मनोविज्ञान",
      personalInfo: "व्यक्तिगत जानकारी",
      beAnAlly: "सहयोगी बनें",
      contactSupport: "संपर्क और सहायता",
      login: "लॉगिन",
      emergency: "आपातकालीन: 112",
    },
    // Hero Section
    hero: {
      badge: "महिला सुरक्षा मंच",
      title: "आपकी सुरक्षा,",
      titleHighlight: "आपकी आवाज़",
      subtitle: "पास में सुरक्षित स्थान खोजें, सहायता संसाधनों तक पहुंचें, आत्मरक्षा सीखें, और तुरंत मदद से जुड़ें। हम आपके लिए यहाँ हैं।",
      openMap: "मानचित्र खोलें",
      findHelp: "पास में मदद खोजें",
      trustedBy: "भोपाल, भारत की महिलाओं द्वारा विश्वसनीय",
      safePlaces: "सुरक्षित स्थान",
      safePlacesDesc: "पुलिस स्टेशन, अस्पताल, सुरक्षित क्षेत्र",
      support247: "24/7 सहायता",
      support247Desc: "आपातकालीन हेल्पलाइन और NGO संपर्क",
      learnPrepare: "सीखें और तैयार रहें",
      learnPrepareDesc: "आत्मरक्षा युक्तियाँ और सुरक्षा मार्गदर्शन",
      safetyMap: "सुरक्षा मानचित्र - भोपाल, भारत",
      exploreMap: "पूरा मानचित्र देखें",
    },
    // How It Works
    howItWorks: {
      title: "SafeHer कैसे काम करता है",
      subtitle: "सरल, विश्वसनीय, और हमेशा सुलभ - आपका सुरक्षा साथी",
      step1Title: "सुरक्षित स्थान खोजें",
      step1Desc: "मानचित्र पर पास के पुलिस स्टेशन, अस्पताल और सुरक्षित क्षेत्र खोजें",
      step2Title: "त्वरित सहायता प्राप्त करें",
      step2Desc: "आपातकालीन नंबर एक्सेस करें और तुरंत सहायता सेवाओं से जुड़ें",
      step3Title: "तैयार रहें",
      step3Desc: "अपनी सुरक्षा के लिए आत्मरक्षा तकनीक और सुरक्षा युक्तियाँ सीखें",
      awarenessTitle: "सुरक्षा जागरूकता महत्वपूर्ण है",
      awarenessDesc: "अपने आसपास के बारे में जागरूक रहना और मदद तक त्वरित पहुंच होना सब कुछ बदल सकता है। SafeHer सुरक्षा संसाधनों को आपकी उंगलियों पर रखता है।",
      available: "उपलब्ध",
      safeLocations: "सुरक्षित स्थान",
      ngosListed: "NGO सूचीबद्ध",
      always: "हमेशा",
    },
    // Footer
    footer: {
      tagline: "आपका सुरक्षा साथी। सुरक्षित स्थान खोजें, संसाधनों तक पहुंचें, और जब भी जरूरत हो सहायता प्राप्त करें।",
      quickLinks: "त्वरित लिंक",
      safetyMap: "सुरक्षा मानचित्र",
      resources: "संसाधन",
      selfDefence: "आत्मरक्षा",
      contactSupport: "संपर्क सहायता",
      emergencyNumbers: "आपातकालीन नंबर",
      womenHelpline: "महिला हेल्पलाइन",
      police: "पुलिस",
      ambulance: "एम्बुलेंस",
      domesticAbuse: "घरेलू हिंसा",
      madeWith: "बनाया गया",
      forWomen: "हर जगह महिलाओं के लिए",
      copyright: "2024 SafeHer. आपकी सुरक्षा, आपकी आवाज़।",
    },
    // Self Defence Page
    selfDefence: {
      pageTitle: "सशक्त आत्मरक्षा",
      pageSubtitle: "किसी भी स्थिति में खुद को सुरक्षित रखने के लिए आवश्यक तकनीकें और जागरूकता कौशल। ज्ञान आपकी सबसे बड़ी सुरक्षा है।",
      awarenessTitle: "जागरूकता और रोकथाम",
      awarenessSubtitle: "सबसे अच्छी आत्मरक्षा जागरूकता से शुरू होती है। संभावित खतरनाक स्थितियों को पहचानना और टालना सीखें।",
      techniquesTitle: "बुनियादी तकनीकें",
      techniquesSubtitle: "सरल लेकिन प्रभावी चालें जो कोई भी सीख सकता है और आपातकालीन स्थितियों में उपयोग कर सकता है।",
      tipsTitle: "सुरक्षा युक्तियाँ",
      getSupport: "सहायता प्राप्त करें",
    },
    // Be An Ally Page
    beAnAlly: {
      pageTitle: "सहयोगी बनें",
      pageSubtitle: "हर जगह महिलाओं के साथ खड़े हों। जानें कि जरूरतमंदों को कैसे पहचानें, प्रतिक्रिया दें और समर्थन करें।",
      recognizeTitle: "संकेतों को पहचानें",
      recognizeSubtitle: "जब किसी को मदद की जरूरत हो तो पहचानना सीखना एक प्रभावी सहयोगी बनने का पहला कदम है।",
      howToHelpTitle: "कैसे मदद करें",
      howToHelpSubtitle: "किसी ऐसे व्यक्ति का समर्थन और सहायता करने के व्यावहारिक तरीके जो संकट या खतरे में हो सकता है।",
      resourcesTitle: "संसाधन और प्रशिक्षण",
      resourcesSubtitle: "बेहतर सहयोगी बनने में मदद के लिए शैक्षिक सामग्री और कार्यक्रम।",
      pledgeTitle: "सहयोगी की प्रतिज्ञा लें",
      pledgeSubtitle: "समाधान का हिस्सा बनने के लिए प्रतिबद्ध हों। आपका समर्थन किसी के जीवन में वास्तविक अंतर ला सकता है।",
      pledgeButton: "मैं सहयोगी बनने की प्रतिज्ञा करता/करती हूं",
    },
    // Contact & Support Page
    contactSupport: {
      pageTitle: "संपर्क और सहायता",
      pageSubtitle: "जब आपको जरूरत हो तब मदद प्राप्त करें। हम संसाधनों, मार्गदर्शन और आपातकालीन सहायता के साथ आपका समर्थन करने के लिए यहां हैं।",
      emergencyTitle: "आपातकालीन संपर्क",
      emergencySubtitle: "तत्काल खतरे की स्थिति में, इन आपातकालीन सेवाओं से तुरंत संपर्क करें।",
      ngosTitle: "NGO और सहायता संगठन",
      ngosSubtitle: "ये संगठन जरूरतमंद महिलाओं के लिए सहायता, परामर्श और मदद प्रदान करते हैं।",
      reportTitle: "घटना की रिपोर्ट करें",
      reportSubtitle: "यदि आपने कोई घटना देखी या अनुभव की है, तो आप यहां रिपोर्ट कर सकते हैं।",
      faqTitle: "अक्सर पूछे जाने वाले प्रश्न",
      getHelpNow: "अभी मदद लें",
    },
    // Personal Info Page
    personalInfo: {
      pageTitle: "व्यक्तिगत जानकारी",
      pageSubtitle: "अपनी महत्वपूर्ण जानकारी और आपातकालीन संपर्कों को एक सुरक्षित स्थान पर रखें।",
      basicInfo: "बुनियादी जानकारी",
      fullName: "पूरा नाम",
      phone: "फ़ोन नंबर",
      email: "ईमेल पता",
      emergencyContacts: "आपातकालीन संपर्क",
      contactName: "संपर्क नाम",
      relationship: "रिश्ता",
      addContact: "संपर्क जोड़ें",
      medicalInfo: "चिकित्सा जानकारी",
      bloodGroup: "रक्त समूह",
      allergies: "एलर्जी",
      medications: "वर्तमान दवाएं",
      address: "पता",
      homeAddress: "घर का पता",
      edit: "संपादित करें",
      save: "सहेजें",
      cancel: "रद्द करें",
      privacyNote: "आपकी जानकारी आपके डिवाइस पर स्थानीय रूप से संग्रहीत है और आपकी सहमति के बिना कभी साझा नहीं की जाती।",
    },
    // Survival Psychology Page
    survivalPsychology: {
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
    // Common
    common: {
      learnMore: "और जानें",
      callNow: "अभी कॉल करें",
      viewAll: "सभी देखें",
      back: "वापस",
      next: "अगला",
      submit: "जमा करें",
      close: "बंद करें",
    },
  },
  bn: {
    // Navbar
    nav: {
      home: "হোম",
      selfDefence: "আত্মরক্ষা",
      survivalPsychology: "সারভাইভাল সাইকোলজি",
      personalInfo: "ব্যক্তিগত তথ্য",
      beAnAlly: "সহযোগী হন",
      contactSupport: "যোগাযোগ ও সহায়তা",
      login: "লগইন",
      emergency: "জরুরি: ১১২",
    },
    // Hero Section
    hero: {
      badge: "মহিলা নিরাপত্তা প্ল্যাটফর্ম",
      title: "আপনার নিরাপত্তা,",
      titleHighlight: "আপনার কণ্ঠ",
      subtitle: "কাছাকাছি নিরাপদ জায়গা খুঁজুন, সহায়তা সংস্থানগুলি অ্যাক্সেস করুন, আত্মরক্ষা শিখুন এবং তাৎক্ষণিকভাবে সাহায্যের সাথে সংযোগ করুন। আমরা আপনার জন্য এখানে আছি।",
      openMap: "মানচিত্র খুলুন",
      findHelp: "কাছাকাছি সাহায্য খুঁজুন",
      trustedBy: "ভোপাল, ভারতের মহিলাদের দ্বারা বিশ্বস্ত",
      safePlaces: "নিরাপদ স্থান",
      safePlacesDesc: "পুলিশ স্টেশন, হাসপাতাল, নিরাপদ অঞ্চল",
      support247: "২৪/৭ সহায়তা",
      support247Desc: "জরুরি হেল্পলাইন এবং এনজিও যোগাযোগ",
      learnPrepare: "শিখুন এবং প্রস্তুত হন",
      learnPrepareDesc: "আত্মরক্ষা টিপস এবং নিরাপত্তা নির্দেশনা",
      safetyMap: "নিরাপত্তা মানচিত্র - ভোপাল, ভারত",
      exploreMap: "সম্পূর্ণ মানচিত্র দেখুন",
    },
    // How It Works
    howItWorks: {
      title: "SafeHer কিভাবে কাজ করে",
      subtitle: "সহজ, নির্ভরযোগ্য এবং সর্বদা অ্যাক্সেসযোগ্য - আপনার নিরাপত্তা সঙ্গী",
      step1Title: "নিরাপদ স্থান খুঁজুন",
      step1Desc: "মানচিত্রে কাছাকাছি পুলিশ স্টেশন, হাসপাতাল এবং নিরাপদ অঞ্চল খুঁজুন",
      step2Title: "দ্রুত সাহায্য পান",
      step2Desc: "জরুরি নম্বর অ্যাক্সেস করুন এবং তাৎক্ষণিকভাবে সহায়তা পরিষেবার সাথে সংযোগ করুন",
      step3Title: "প্রস্তুত থাকুন",
      step3Desc: "নিজেকে রক্ষা করতে আত্মরক্ষা কৌশল এবং নিরাপত্তা টিপস শিখুন",
      awarenessTitle: "নিরাপত্তা সচেতনতা গুরুত্বপূর্ণ",
      awarenessDesc: "আপনার চারপাশ সম্পর্কে সচেতন থাকা এবং সাহায্যে দ্রুত অ্যাক্সেস থাকা সব পার্থক্য তৈরি করতে পারে। SafeHer আপনার নখদর্পণে নিরাপত্তা সংস্থান রাখে।",
      available: "উপলব্ধ",
      safeLocations: "নিরাপদ স্থান",
      ngosListed: "এনজিও তালিকাভুক্ত",
      always: "সর্বদা",
    },
    // Footer
    footer: {
      tagline: "আপনার নিরাপত্তা সঙ্গী। নিরাপদ স্থান খুঁজুন, সংস্থান অ্যাক্সেস করুন এবং যখনই প্রয়োজন সহায়তা পান।",
      quickLinks: "দ্রুত লিংক",
      safetyMap: "নিরাপত্তা মানচিত্র",
      resources: "সংস্থান",
      selfDefence: "আত্মরক্ষা",
      contactSupport: "যোগাযোগ সহায়তা",
      emergencyNumbers: "জরুরি নম্বর",
      womenHelpline: "মহিলা হেল্পলাইন",
      police: "পুলিশ",
      ambulance: "অ্যাম্বুলেন্স",
      domesticAbuse: "গার্হস্থ্য নির্যাতন",
      madeWith: "তৈরি",
      forWomen: "সর্বত্র মহিলাদের জন্য",
      copyright: "২০২৪ SafeHer। আপনার নিরাপত্তা, আপনার কণ্ঠ।",
    },
    // Self Defence Page
    selfDefence: {
      pageTitle: "ক্ষমতায়নকারী আত্মরক্ষা",
      pageSubtitle: "যেকোনো পরিস্থিতিতে নিজেকে নিরাপদ রাখতে প্রয়োজনীয় কৌশল এবং সচেতনতা দক্ষতা। জ্ঞান আপনার সবচেয়ে বড় সুরক্ষা।",
      awarenessTitle: "সচেতনতা এবং প্রতিরোধ",
      awarenessSubtitle: "সেরা আত্মরক্ষা সচেতনতা দিয়ে শুরু হয়। সম্ভাব্য বিপজ্জনক পরিস্থিতি চিনতে এবং এড়াতে শিখুন।",
      techniquesTitle: "মৌলিক কৌশল",
      techniquesSubtitle: "সহজ কিন্তু কার্যকর পদক্ষেপ যা যে কেউ শিখতে পারে এবং জরুরি পরিস্থিতিতে ব্যবহার করতে পারে।",
      tipsTitle: "নিরাপত্তা টিপস",
      getSupport: "সহায়তা পান",
    },
    // Be An Ally Page
    beAnAlly: {
      pageTitle: "সহযোগী হন",
      pageSubtitle: "সর্বত্র মহিলাদের সাথে দাঁড়ান। যাদের সাহায্য প্রয়োজন তাদের চিনতে, সাড়া দিতে এবং সমর্থন করতে শিখুন।",
      recognizeTitle: "লক্ষণগুলি চিনুন",
      recognizeSubtitle: "কারো কখন সাহায্যের প্রয়োজন হতে পারে তা শনাক্ত করতে শেখা একজন কার্যকর সহযোগী হওয়ার প্রথম পদক্ষেপ।",
      howToHelpTitle: "কিভাবে সাহায্য করবেন",
      howToHelpSubtitle: "যে কেউ সংকটে বা বিপদে থাকতে পারে তাকে সমর্থন এবং সহায়তা করার ব্যবহারিক উপায়।",
      resourcesTitle: "সংস্থান এবং প্রশিক্ষণ",
      resourcesSubtitle: "আপনাকে একজন ভালো সহযোগী হতে সাহায্য করার জন্য শিক্ষামূলক উপকরণ এবং প্রোগ্রাম।",
      pledgeTitle: "সহযোগী প্রতিজ্ঞা নিন",
      pledgeSubtitle: "সমাধানের অংশ হতে প্রতিশ্রুতিবদ্ধ হন। আপনার সমর্থন কারো জীবনে সত্যিকারের পার্থক্য আনতে পারে।",
      pledgeButton: "আমি সহযোগী হওয়ার প্রতিজ্ঞা করছি",
    },
    // Contact & Support Page
    contactSupport: {
      pageTitle: "যোগাযোগ এবং সহায়তা",
      pageSubtitle: "যখন প্রয়োজন তখন সাহায্য পান। আমরা সংস্থান, নির্দেশনা এবং জরুরি সহায়তা দিয়ে আপনাকে সমর্থন করতে এখানে আছি।",
      emergencyTitle: "জরুরি যোগাযোগ",
      emergencySubtitle: "তাৎক্ষণিক বিপদের ক্ষেত্রে, এই জরুরি পরিষেবাগুলিতে এখনই যোগাযোগ করুন।",
      ngosTitle: "এনজিও এবং সহায়তা সংস্থা",
      ngosSubtitle: "এই সংস্থাগুলি প্রয়োজনে মহিলাদের জন্য সহায়তা, পরামর্শ এবং সাহায্য প্রদান করে।",
      reportTitle: "একটি ঘটনা রিপোর্ট করুন",
      reportSubtitle: "আপনি যদি কোনো ঘটনা দেখে থাকেন বা অনুভব করেছেন, আপনি এখানে রিপোর্ট করতে পারেন।",
      faqTitle: "সাধারণ জিজ্ঞাসা",
      getHelpNow: "এখনই সাহায্য নিন",
    },
    // Personal Info Page
    personalInfo: {
      pageTitle: "ব্যক্তিগত তথ্য",
      pageSubtitle: "আপনার গুরুত্বপূর্ণ তথ্য এবং জরুরি যোগাযোগ একটি নিরাপদ স্থানে রাখুন।",
      basicInfo: "মৌলিক তথ্য",
      fullName: "পুরো নাম",
      phone: "ফোন নম্বর",
      email: "ইমেল ঠিকানা",
      emergencyContacts: "জরুরি যোগাযোগ",
      contactName: "যোগাযোগের নাম",
      relationship: "সম্পর্ক",
      addContact: "যোগাযোগ যোগ করুন",
      medicalInfo: "চিকিৎসা তথ্য",
      bloodGroup: "রক্তের গ্রুপ",
      allergies: "অ্যালার্জি",
      medications: "বর্তমান ওষুধ",
      address: "ঠিকানা",
      homeAddress: "বাড়ির ঠিকানা",
      edit: "সম্পাদনা",
      save: "সংরক্ষণ",
      cancel: "বাতিল",
      privacyNote: "আপনার তথ্য আপনার ডিভাইসে স্থানীয়ভাবে সংরক্ষিত এবং আপনার সম্মতি ছাড়া কখনই শেয়ার করা হয় না।",
    },
    // Survival Psychology Page
    survivalPsychology: {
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
    // Common
    common: {
      learnMore: "আরও জানুন",
      callNow: "এখনই কল করুন",
      viewAll: "সব দেখুন",
      back: "পিছনে",
      next: "পরবর্তী",
      submit: "জমা দিন",
      close: "বন্ধ করুন",
    },
  },
  ta: {
    // Navbar
    nav: {
      home: "முகப்பு",
      selfDefence: "தற்காப்பு",
      survivalPsychology: "உயிர்வாழ் உளவியல்",
      personalInfo: "தனிப்பட்ட தகவல்",
      beAnAlly: "கூட்டாளியாக இருங்கள்",
      contactSupport: "தொடர்பு & ஆதரவு",
      login: "உள்நுழைவு",
      emergency: "அவசரநிலை: 112",
    },
    // Hero Section
    hero: {
      badge: "பெண்கள் பாதுகாப்பு தளம்",
      title: "உங்கள் பாதுகாப்பு,",
      titleHighlight: "உங்கள் குரல்",
      subtitle: "அருகிலுள்ள பாதுகாப்பான இடங்களைக் கண்டறியுங்கள், ஆதரவு வளங்களை அணுகுங்கள், தற்காப்பு கற்றுக்கொள்ளுங்கள், உடனடியாக உதவியுடன் இணையுங்கள். நாங்கள் உங்களுக்காக இங்கே இருக்கிறோம்।",
      openMap: "வரைபடத்தைத் திற",
      findHelp: "அருகிலுள்ள உதவியைக் கண்டறி",
      trustedBy: "போபால், இந்தியாவில் உள்ள பெண்களால் நம்பப்படுகிறது",
      safePlaces: "பாதுகாப்பான இடங்கள்",
      safePlacesDesc: "காவல் நிலையங்கள், மருத்துவமனைகள், பாதுகாப்பு மண்டலங்கள்",
      support247: "24/7 ஆதரவு",
      support247Desc: "அவசர உதவி எண்கள் & NGO தொடர்புகள்",
      learnPrepare: "கற்றுக்கொள் & தயாராக இரு",
      learnPrepareDesc: "தற்காப்பு உதவிக்குறிப்புகள் & பாதுகாப்பு வழிகாட்டுதல்",
      safetyMap: "பாதுகாப்பு வரைபடம் - போபால், இந்தியா",
      exploreMap: "முழு வரைபடத்தை ஆராய்",
    },
    // How It Works
    howItWorks: {
      title: "SafeHer எப்படி வேலை செய்கிறது",
      subtitle: "எளிமையான, நம்பகமான மற்றும் எப்போதும் அணுகக்கூடிய - உங்கள் பாதுகாப்பு துணை",
      step1Title: "பாதுகாப்பான இடங்களைக் கண்டறி",
      step1Desc: "வரைபடத்தில் அருகிலுள்ள காவல் நிலையங்கள், மருத்துவமனைகள் மற்றும் பாதுகாப்பு மண்டலங்களைக் கண்டறியுங்கள்",
      step2Title: "விரைவான உதவி பெறுங்கள்",
      step2Desc: "அவசர எண்களை அணுகி, ஆதரவு சேவைகளுடன் உடனடியாக இணையுங்கள்",
      step3Title: "தயாராக இருங்கள்",
      step3Desc: "உங்களைப் பாதுகாக்க தற்காப்பு நுட்பங்கள் மற்றும் பாதுகாப்பு உதவிக்குறிப்புகளைக் கற்றுக்கொள்ளுங்கள்",
      awarenessTitle: "பாதுகாப்பு விழிப்புணர்வு முக்கியம்",
      awarenessDesc: "உங்கள் சுற்றுப்புறத்தைப் பற்றி விழிப்புடன் இருப்பதும் உதவிக்கு விரைவான அணுகல் இருப்பதும் அனைத்து வேறுபாட்டையும் உருவாக்க முடியும். SafeHer பாதுகாப்பு வளங்களை உங்கள் விரல் நுனியில் வைக்கிறது.",
      available: "கிடைக்கும்",
      safeLocations: "பாதுகாப்பான இடங்கள்",
      ngosListed: "NGO பட்டியலிடப்பட்டுள்ளன",
      always: "எப்போதும்",
    },
    // Footer
    footer: {
      tagline: "உங்கள் பாதுகாப்பு துணை. பாதுகாப்பான இடங்களைக் கண்டறியுங்கள், வளங்களை அணுகுங்கள், தேவைப்படும்போது ஆதரவைப் பெறுங்கள்.",
      quickLinks: "விரைவு இணைப்புகள்",
      safetyMap: "பாதுகாப்பு வரைபடம்",
      resources: "வளங்கள்",
      selfDefence: "தற்காப்பு",
      contactSupport: "தொடர்பு ஆதரவு",
      emergencyNumbers: "அவசர எண்கள்",
      womenHelpline: "பெண்கள் உதவி எண்",
      police: "காவல்துறை",
      ambulance: "ஆம்புலன்ஸ்",
      domesticAbuse: "குடும்ப வன்முறை",
      madeWith: "உருவாக்கப்பட்டது",
      forWomen: "எல்லா இடத்திலும் உள்ள பெண்களுக்காக",
      copyright: "2024 SafeHer. உங்கள் பாதுகாப்பு, உங்கள் குரல்.",
    },
    // Self Defence Page
    selfDefence: {
      pageTitle: "அதிகாரமளிக்கும் தற்காப்பு",
      pageSubtitle: "எந்தச் சூழ்நிலையிலும் உங்களைப் பாதுகாப்பாக வைத்திருக்க அத்தியாவசிய நுட்பங்கள் மற்றும் விழிப்புணர்வு திறன்கள். அறிவே உங்கள் மிகப்பெரிய பாதுகாப்பு.",
      awarenessTitle: "விழிப்புணர்வு & தடுப்பு",
      awarenessSubtitle: "சிறந்த தற்காப்பு விழிப்புணர்வுடன் தொடங்குகிறது. சாத்தியமான ஆபத்தான சூழ்நிலைகளை அடையாளம் கண்டு தவிர்க்க கற்றுக்கொள்ளுங்கள்.",
      techniquesTitle: "அடிப்படை நுட்பங்கள்",
      techniquesSubtitle: "எளிமையான ஆனால் பயனுள்ள நடவடிக்கைகள் யாரும் கற்றுக்கொள்ளலாம் மற்றும் அவசர சூழ்நிலைகளில் பயன்படுத்தலாம்.",
      tipsTitle: "பாதுகாப்பு உதவிக்குறிப்புகள்",
      getSupport: "ஆதரவு பெறுங்கள்",
    },
    // Be An Ally Page
    beAnAlly: {
      pageTitle: "கூட்டாளியாக இருங்கள்",
      pageSubtitle: "எல்லா இடத்திலும் உள்ள பெண்களுடன் நிற்கவும். உதவி தேவைப்படுபவர்களை அடையாளம் காண, பதிலளிக்க மற்றும் ஆதரிக்க கற்றுக்கொள்ளுங்கள்.",
      recognizeTitle: "அறிகுறிகளை அடையாளம் காணுங்கள்",
      recognizeSubtitle: "யாருக்காவது உதவி தேவைப்படும்போது அடையாளம் காண கற்றுக்கொள்வது ஒரு பயனுள்ள கூட்டாளியாக இருப்பதற்கான முதல் படியாகும்.",
      howToHelpTitle: "எப்படி உதவுவது",
      howToHelpSubtitle: "துன்பத்தில் அல்லது ஆபத்தில் இருக்கக்கூடிய ஒருவரை ஆதரிக்கவும் உதவிக்கவும் நடைமுறை வழிகள்.",
      resourcesTitle: "வளங்கள் & பயிற்சி",
      resourcesSubtitle: "சிறந்த கூட்டாளியாக மாற உங்களுக்கு உதவும் கல்வி பொருட்கள் மற்றும் திட்டங்கள்.",
      pledgeTitle: "கூட்டாளி உறுதிமொழி எடுங்கள்",
      pledgeSubtitle: "தீர்வின் ஒரு பகுதியாக இருக்க உறுதியளியுங்கள். உங்கள் ஆதரவு ஒருவரின் வாழ்க்கையில் உண்மையான மாற்றத்தை ஏற்படுத்த முடியும்.",
      pledgeButton: "நான் கூட்டாளியாக இருப்பேன் என்று உறுதியளிக்கிறேன்",
    },
    // Contact & Support Page
    contactSupport: {
      pageTitle: "தொடர்பு & ஆதரவு",
      pageSubtitle: "உங்களுக்கு தேவைப்படும்போது உதவி பெறுங்கள். வளங்கள், வழிகாட்டுதல் மற்றும் அவசர உதவியுடன் உங்களை ஆதரிக்க நாங்கள் இங்கே இருக்கிறோம்.",
      emergencyTitle: "அவசர தொடர்புகள்",
      emergencySubtitle: "உடனடி ஆபத்து ஏற்பட்டால், இந்த அவசர சேவைகளை உடனடியாக தொடர்பு கொள்ளுங்கள்.",
      ngosTitle: "NGOs & ஆதரவு அமைப்புகள்",
      ngosSubtitle: "இந்த அமைப்புகள் தேவைப்படும் பெண்களுக்கு ஆதரவு, ஆலோசனை மற்றும் உதவி வழங்குகின்றன.",
      reportTitle: "சம்பவத்தைப் புகாரளியுங்கள்",
      reportSubtitle: "நீங்கள் ஒரு சம்பவத்தைக் கண்டிருந்தாலோ அல்லது அனுபவித்திருந்தாலோ, இங்கே புகாரளிக்கலாம்.",
      faqTitle: "அடிக்கடி கேட்கப்படும் கேள்விகள்",
      getHelpNow: "இப்போது உதவி பெறுங்கள்",
    },
    // Personal Info Page
    personalInfo: {
      pageTitle: "தனிப்பட்ட தகவல்",
      pageSubtitle: "உங்கள் முக்கியமான தகவல் மற்றும் அவசர தொடர்புகளை ஒரு பாதுகாப்பான இடத்தில் வைத்திருங்கள்.",
      basicInfo: "அடிப்படை தகவல்",
      fullName: "முழு பெயர்",
      phone: "தொலைபேசி எண்",
      email: "மின்னஞ்சல் முகவரி",
      emergencyContacts: "அவசர தொடர்புகள்",
      contactName: "தொடர்பு பெயர்",
      relationship: "உறவு",
      addContact: "தொடர்பு சேர்",
      medicalInfo: "மருத்துவ தகவல்",
      bloodGroup: "இரத்த வகை",
      allergies: "ஒவ்வாமைகள்",
      medications: "தற்போதைய மருந்துகள்",
      address: "முகவரி",
      homeAddress: "வீட்டு முகவரி",
      edit: "திருத்து",
      save: "சேமி",
      cancel: "ரத்துசெய்",
      privacyNote: "உங்கள் தகவல் உங்கள் சாதனத்தில் உள்ளூரில் சேமிக்கப்பட்டு, உங்கள் ஒப்புதல் இல்லாமல் ஒருபோதும் பகிரப்படாது.",
    },
    // Survival Psychology Page
    survivalPsychology: {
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
    // Common
    common: {
      learnMore: "மேலும் அறிக",
      callNow: "இப்போது அழைக்கவும்",
      viewAll: "அனைத்தையும் காண்க",
      back: "பின்னால்",
      next: "அடுத்து",
      submit: "சமர்ப்பிக்கவும்",
      close: "மூடு",
    },
  },
}

type LanguageContextType = {
  language: Language
  setLanguage: (lang: Language) => void
  t: typeof translations.en
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  // Load saved language preference
  useEffect(() => {
    const saved = localStorage.getItem("safeher-language") as Language
    if (saved && ["en", "hi", "bn", "ta"].includes(saved)) {
      setLanguage(saved)
    }
  }, [])

  // Save language preference
  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("safeher-language", lang)
  }

  const t = translations[language]

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
