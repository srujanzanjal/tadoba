export const translations = {
  en: {
    // Auth
    login: "Login",
    logout: "Logout",
    email: "Email",
    password: "Password",
    signIn: "Sign In",

    // Navigation
    dashboard: "Dashboard",
    detections: "Detections",
    alerts: "Alerts",
    sos: "SOS",
    knowledge: "Knowledge Base",
    analytics: "Analytics",
    users: "Users",

    // Dashboard
    welcome: "Welcome",
    recentDetections: "Recent Detections",
    activeAlerts: "Active Alerts",
    reportDetection: "Report Detection",
    activateSOS: "Activate SOS",

    // Animals
    tiger: "Tiger",
    leopard: "Leopard",
    sloth_bear: "Sloth Bear",
    wild_boar: "Wild Boar",
    elephant: "Elephant",
    other: "Other",

    // Severity
    low: "Low",
    medium: "Medium",
    high: "High",
    critical: "Critical",

    // SOS
    sosActive: "SOS Active",
    sosHelp: 'Say "Help", "SOS", or "Madat" to activate voice SOS',
    location: "Location",
    status: "Status",

    // Common
    loading: "Loading...",
    error: "Error",
    success: "Success",
    cancel: "Cancel",
    save: "Save",
    delete: "Delete",
    edit: "Edit",
    view: "View",
    search: "Search",
    filter: "Filter",
    export: "Export",
  },
  mr: {
    // Auth
    login: "लॉगिन",
    logout: "लॉगआउट",
    email: "ईमेल",
    password: "पासवर्ड",
    signIn: "साइन इन करा",

    // Navigation
    dashboard: "डॅशबोर्ड",
    detections: "शोध",
    alerts: "सूचना",
    sos: "एसओएस",
    knowledge: "ज्ञान केंद्र",
    analytics: "विश्लेषण",
    users: "वापरकर्ते",

    // Dashboard
    welcome: "स्वागत",
    recentDetections: "अलीकडील शोध",
    activeAlerts: "सक्रिय सूचना",
    reportDetection: "शोध नोंदवा",
    activateSOS: "एसओएस सक्रिय करा",

    // Animals
    tiger: "वाघ",
    leopard: "बिबट्या",
    sloth_bear: "अस्वल",
    wild_boar: "रानडुक्कर",
    elephant: "हत्ती",
    other: "इतर",

    // Severity
    low: "कमी",
    medium: "मध्यम",
    high: "उच्च",
    critical: "गंभीर",

    // SOS
    sosActive: "एसओएस सक्रिय",
    sosHelp: '"मदत", "एसओएस", किंवा "मदत" म्हणा',
    location: "स्थान",
    status: "स्थिती",

    // Common
    loading: "लोड होत आहे...",
    error: "त्रुटी",
    success: "यशस्वी",
    cancel: "रद्द करा",
    save: "जतन करा",
    delete: "हटवा",
    edit: "संपादित करा",
    view: "पहा",
    search: "शोधा",
    filter: "फिल्टर",
    export: "निर्यात",
  },
}

export function useTranslation(language: "en" | "mr") {
  return (key: keyof typeof translations.en) => {
    return translations[language][key] || key
  }
}
