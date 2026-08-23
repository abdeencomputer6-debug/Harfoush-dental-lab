export interface LabContent {
  name: string;
  suffix: string;
  tagline: string;
  mottoBullets: string[];
  quote: string;
  values: string;
  aboutBrief: string;
  aboutExtended: string;
  phone1: string;
  phone1Raw: string;
  phone2: string;
  phone2Raw: string;
  email: string;
  facebook: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  tiktokUrl: string;
  location: string;
  locationMapsUrl: string;
  workingHours: string;
  slogan: string;
  footerAppreciation: string;
}

export const LAB_CONTENT_AR: LabContent = {
  name: "حـرفـوش",
  suffix: "معمل أسنان رقمي متطور",
  tagline: "حلول طب الأسنان المتميزة",
  mottoBullets: ["دقة رقمية", "جماليات فائقة", "موثوقية دائمة"],
  quote: "الجودة ليست مجرد عمل، إنها عادة متأصلة",
  values: "احترافية | دقة متناهية | شغف بالإتقان",
  aboutBrief: "معمل حرفوش لتركيبات وتجميل الأسنان - نكرّس خبراتنا لتقديم تركيبات سنية عالية الجودة والدقة والجمالية بأحدث تقنيات CAD/CAM والخامات العالمية المعتمدة.",
  aboutExtended: "نجمع بين الدقة الرقمية المتطورة والحرفية اليدوية المتقنة لنبتكر تركيبات تفوق أعلى المعايير الطبية والجمالية.",
  phone1: "010 2247 1965",
  phone1Raw: "201022471965",
  phone2: "03 424 9312",
  phone2Raw: "034249312",
  email: "harfoushdentallab@gmail.com",
  facebook: "Harfoush Dental Lab - معمل حرفوش للأسنان",
  facebookUrl: "https://www.facebook.com/share/1QKRud4FtV/",
  instagramUrl: "https://instagram.com",
  youtubeUrl: "https://youtube.com",
  tiktokUrl: "https://tiktok.com",
  location: "الإسكندرية - سموحة بجوار جامعة فاروس، برادايس ١",
  locationMapsUrl: "https://www.google.com/maps/search/?api=1&query=Pharos+University+Smouha+Alexandria+Paradise+1",
  workingHours: "السبت - الخميس: 9:00 صباحاً - 9:00 مساءً",
  slogan: "صُنعت بدقة، بُنيت على الثقة.",
  footerAppreciation: "شكراً لاختياركم معمل حرفوش"
};

export const LAB_CONTENT_EN: LabContent = {
  name: "HARFOUSH",
  suffix: "Dental lab",
  tagline: "PREMIUM DENTAL SOLUTIONS",
  mottoBullets: ["Precision", "Esthetics", "Reliability"],
  quote: "Quality is not an act, IT'S A HABIT",
  values: "PROFESSIONAL | PRECISION | PASSION",
  aboutBrief: "Harfoush Dental Lab is dedicated to delivering high-quality, esthetic and precision-crafted dental restorations using the latest technology and premium materials.",
  aboutExtended: "We combine digital precision with artisan craftsmanship to create restorations that exceed expectations.",
  phone1: "+20 10 2247 1965",
  phone1Raw: "201022471965",
  phone2: "+20 3 424 9312",
  phone2Raw: "034249312",
  email: "harfoushdentallab@gmail.com",
  facebook: "Harfoush Dental Lab",
  facebookUrl: "https://www.facebook.com/share/1QKRud4FtV/",
  instagramUrl: "https://instagram.com",
  youtubeUrl: "https://youtube.com",
  tiktokUrl: "https://tiktok.com",
  location: "Alexandria - Smouha, Next to Pharos University, Paradise 1",
  locationMapsUrl: "https://www.google.com/maps/search/?api=1&query=Pharos+University+Smouha+Alexandria+Paradise+1",
  workingHours: "Saturday - Thursday: 9:00 AM - 9:00 PM",
  slogan: "MADE WITH PRECISION, BUILT ON TRUST.",
  footerAppreciation: "THANK YOU FOR CHOOSING US"
};

export const UI_TRANSLATIONS = {
  ar: {
    // Navigation & Header
    navAbout: "عن المعمل",
    navServices: "خدماتنا",
    navGallery: "معرض الأعمال",
    navVideo: "فيديو تعريفي",
    navContact: "تواصل معنا",
    navRxOrder: "طلب تركيبة",
    posterQR: "باركود المعمل",
    phoneFrameMode: "شاشة الموبايل",
    fluidViewMode: "العرض الكامل",
    quickJump: "انتقال سريع:",
    
    // Hero
    scanToDiscover: "امسح الباركود للاكتشاف",
    exploreServicesBtn: "استكشف خدماتنا",
    whyChooseUsBtn: "لماذا تختارنا؟",
    heroBadge1: "تصميم رقمي فائق الدقة Exocad",
    heroBadge2: "خراطة رقمية 5 محاور",
    heroBadge3: "تواصل مباشر مع العيادة",

    // About Us
    aboutSectionBadge: "الدقة والحرفية",
    aboutHeading: "عن المعمل",
    aboutSubheading: "حيث تلتقي التكنولوجيا الرقمية مع الفن السني الرفيع",
    techStatsTitle: "معايير الجودة العالمية في كل عمل",
    interactiveSpecs: "المواصفات الفنية",

    // Services
    servicesBadge: "كتالوج التركيبات المعملية",
    servicesHeading: "خدماتنا المتميزة",
    servicesSubheading: "8 حلول علاجية وتجميلية متكاملة وفق أحدث المعايير الطبية",
    serviceViewDetails: "تفاصيل ومواصفات",
    serviceRequest: "طلب هذه التركيبة",
    turnaround: "مدة التنفيذ",
    warranty: "الضمان المعملي",
    materials: "الخامات المستخدمة",
    indications: "دواعي الاستخدام",
    shadeSystem: "نظام التلوين والتطابق",

    // Gallery
    galleryBadge: "معرض الحالات السريرية",
    galleryHeading: "إتقان وجماليات في أدق التفاصيل",
    gallerySubheading: "شاهد نتائج التركيبات الواقعية مع دقة التدرج اللوني وملمس السطح الميكروني الطبيعي",
    filterAll: "جميع الحالات",
    filterZirconia: "الزركونيا",
    filterEmax: "إيماكس",
    filterVeneers: "الفينير والعدسات",
    filterImplants: "زراعة الأسنان",
    caseUnits: "عدد الوحدات",
    caseMaterial: "الخامة",
    caseShade: "درجة اللون",
    clinicalNotes: "ملاحظات الحالة السريرية",

    // Video Showreel
    videoBadge: "الدقة في الحركة",
    videoHeading: "شاهد دقة أعمالنا",
    videoSubheading: "(الدقة والاحتراف في كل تفصيلة)",
    videoTourTitle: "جولة داخل المعمل وخطوات الإنتاج",
    videoPlayPrompt: "انقر لتشغيل الفيديو واستعراض مراحل العمل",
    videoBadgeLabTour: "فيديو تعريفي شامل",

    // Contact
    contactBadge: "تواصل فوري",
    contactHeading: "تواصل مع معمل حرفوش",
    contactSubheading: "فريقنا جاهز لاستقبال ملفات المسح الرقمي (STL/PLY)، المقاسات التقليدية، والطلبات الخاصة من جميع العيادات والمراكز.",
    phoneDirect: "أرقام الهاتف المباشرة",
    phoneLine1: "واتساب وموبايل",
    phoneLine2: "هاتف أرضي (الإسكندرية)",
    emailSupport: "البريد الإلكتروني للملفات",
    emailLabel: "البريد الإلكتروني",
    facebookLabel: "صفحة الفيسبوك الرسمية",
    addressLabel: "عنوان المعمل (الإسكندرية)",
    laboratoryLocation: "عنوان ومقر المعمل",
    workingSchedule: "مواعيد العمل والاستلام",
    chatWhatsAppBtn: "مراسلة مباشرة عبر واتساب",
    whatsappBtn: "مراسلة فورية عبر واتساب (01022471965)",
    followUsTitle: "تابعونا على وسائل التواصل الاجتماعي",
    openMapsBtn: "عرض في خرائط Google",
    callNowBtn: "اتصال هاتفي مباشر",
    submitRxOnlineBtn: "إرسال روشتة رقمية (Rx)",
    findOnMaps: "عرض الموقع على خرائط جوجل",

    // Screens Overview
    screensOverviewBadge: "هيكلية التطبيق الرقمي",
    screensOverviewHeading: "استعراض شاشات المعمل المتكاملة",
    screensCount: "5 أقسام سريرية متخصصة",
    viewSection: "عرض القسم",

    // Prescription Modal
    rxModalTitle: "استمارة طلب تركيبة معملية رقمية",
    rxModalSub: "أدخل تفاصيل الحالة ليتم إعدادها وإرسالها فوراً إلى المعمل عبر واتساب",
    doctorNameLabel: "اسم الطبيب / الدكتورة",
    clinicNameLabel: "اسم المركز أو العيادة",
    doctorPhoneLabel: "رقم هاتف العيادة / الموبايل",
    patientNameLabel: "اسم أو رمز الحالة (المريض)",
    selectServiceLabel: "نوع التركيبة المطلوبة",
    toothNumbersLabel: "أرقام الأسنان (مثال: 11, 21, 22)",
    shadeLabel: "درجة اللون (مثال: VITA A1, BL2)",
    urgencyLabel: "درجة الاستعجال",
    urgencyStandard: "عادي (قياسي)",
    urgencyRush: "عاجل (24 - 48 ساعة)",
    urgencyEmergency: "طارئ جداً (نفس اليوم)",
    deliveryDateLabel: "تاريخ الاستلام المطلوب",
    clinicalNotesLabel: "تعليمات وملاحظات الطبيب الفنية",
    sendRxWhatsAppBtn: "إرسال طلب التركيبة عبر واتساب",
    closeBtn: "إغلاق",
    rxSuccessMessage: "تم تجهيز الروشتة المعملية بنجاح! سيتم تحويلك إلى واتساب المعمل...",

    // Why Choose Us Modal
    whyChooseTitle: "لماذا يفضل الأطباء معمل حرفوش؟",
    whyChooseSub: "نلتزم بأعلى معايير الدقة الهندسية والجمالية مع خامات طبية عالمية معتمدة 100%",

    // Scan QR Modal
    scanQRTitle: "امسح الباركود لاكتشاف حلولنا",
    scanQRSub: "احفظ وشارك رابط منصة المعمل مع فريق عيادتك وزملائك الأطباء",
    copyLinkBtn: "نسخ رابط المنصة",
    linkCopied: "تم نسخ الرابط!",
    shareWhatsAppBtn: "مشاركة عبر واتساب",

    // Footer
    footerSlogan: "صُنعت بدقة، بُنيت على الثقة",
    footerThankYou: "شكراً لثقتكم واختياركم معمل حرفوش",
    backToTop: "الرجوع للأعلى",
    copyright: "جميع الحقوق محفوظة © معمل حرفوش للأسنان",

    // Language Toggle
    switchLangText: "English",
    currentLangName: "العربية"
  },
  en: {
    // Navigation & Header
    navAbout: "About Us",
    navServices: "Services",
    navGallery: "Gallery",
    navVideo: "Showreel",
    navContact: "Contact Us",
    navRxOrder: "Digital Rx",
    posterQR: "Poster QR",
    phoneFrameMode: "Phone Frame View",
    fluidViewMode: "Fluid Full View",
    quickJump: "Quick Jump:",

    // Hero
    scanToDiscover: "SCAN TO DISCOVER",
    exploreServicesBtn: "EXPLORE OUR SERVICES",
    whyChooseUsBtn: "WHY CHOOSE US?",
    heroBadge1: "Exocad Digital CAD Design",
    heroBadge2: "5-Axis Precision Milling",
    heroBadge3: "Direct Clinic Communication",

    // About Us
    aboutSectionBadge: "PRECISION & CRAFTSMANSHIP",
    aboutHeading: "ABOUT US",
    aboutSubheading: "Where Digital Precision Meets Dental Artistry",
    techStatsTitle: "Global Quality Standards in Every Unit",
    interactiveSpecs: "Technical Specs",

    // Services
    servicesBadge: "RESTORATION CATALOG",
    servicesHeading: "OUR SERVICES",
    servicesSubheading: "8 Comprehensive Dental Solutions engineered with clinical excellence",
    serviceViewDetails: "View Details & Specs",
    serviceRequest: "Request This Service",
    turnaround: "Turnaround",
    warranty: "Lab Warranty",
    materials: "Materials Used",
    indications: "Indications",
    shadeSystem: "Shade Matching",

    // Gallery
    galleryBadge: "CLINICAL CASE SHOWCASE",
    galleryHeading: "ESTHETIC MASTERY IN FOCUS",
    gallerySubheading: "Real clinical outcomes highlighting biomimetic texture and shade gradient mastery",
    filterAll: "All Cases",
    filterZirconia: "Zirconia",
    filterEmax: "E-Max",
    filterVeneers: "Veneers",
    filterImplants: "Implants",
    caseUnits: "Units",
    caseMaterial: "Material",
    caseShade: "Shade",
    clinicalNotes: "Clinical Notes",

    // Video Showreel
    videoBadge: "PRECISION IN MOTION",
    videoHeading: "WATCH OUR WORK",
    videoSubheading: "(Precision in every detail)",
    videoTourTitle: "Full Lab Tour & Production Workflow",
    videoPlayPrompt: "Click to play and inspect our high-tech workflow",
    videoBadgeLabTour: "Lab Tour Feature",

    // Contact
    contactBadge: "DIRECT ACCESS",
    contactHeading: "CONTACT US",
    contactSubheading: "Ready to collaborate? Send your digital files, impressions, or inquiries directly to our team.",
    phoneDirect: "Direct Phone Lines",
    phoneLine1: "WhatsApp & Mobile",
    phoneLine2: "Landline Phone (Alexandria)",
    emailSupport: "Email for Digital Scans",
    emailLabel: "Email Address",
    facebookLabel: "Official Facebook Page",
    addressLabel: "Lab Address (Alexandria)",
    laboratoryLocation: "Laboratory Location",
    workingSchedule: "Working Hours",
    chatWhatsAppBtn: "WHATSAPP US",
    whatsappBtn: "DIRECT WHATSAPP (01022471965)",
    followUsTitle: "Follow Us On Social Media",
    openMapsBtn: "Open in Google Maps",
    callNowBtn: "CALL NOW",
    submitRxOnlineBtn: "SUBMIT DIGITAL RX",
    findOnMaps: "View on Google Maps",

    // Screens Overview
    screensOverviewBadge: "MOBILE APP ARCHITECTURE",
    screensOverviewHeading: "Complete Mobile App Screen Overview",
    screensCount: "5 Dedicated Clinical Modules",
    viewSection: "View Section",

    // Prescription Modal
    rxModalTitle: "Digital Dental Lab Prescription (Rx)",
    rxModalSub: "Submit case details directly to our lab via WhatsApp for instant scheduling",
    doctorNameLabel: "Doctor's Name",
    clinicNameLabel: "Clinic / Center Name",
    doctorPhoneLabel: "Mobile / WhatsApp Number",
    patientNameLabel: "Patient Name / ID Code",
    selectServiceLabel: "Select Restoration Service",
    toothNumbersLabel: "Tooth Number(s) (e.g., 11, 21, 22)",
    shadeLabel: "Shade (e.g., VITA A1, BL2)",
    urgencyLabel: "Urgency Level",
    urgencyStandard: "Standard (Normal Turnaround)",
    urgencyRush: "Rush (24 - 48 Hours)",
    urgencyEmergency: "Emergency (Same Day)",
    deliveryDateLabel: "Required Delivery Date",
    clinicalNotesLabel: "Clinical & Technical Instructions",
    sendRxWhatsAppBtn: "Send Rx via WhatsApp",
    closeBtn: "Close",
    rxSuccessMessage: "Prescription generated! Redirecting to Harfoush Dental Lab WhatsApp...",

    // Why Choose Us Modal
    whyChooseTitle: "Why Dental Surgeons Choose Harfoush Lab",
    whyChooseSub: "Uncompromising engineering tolerances, certified biocompatible materials, and artisan esthetics",

    // Scan QR Modal
    scanQRTitle: "SCAN TO DISCOVER PREMIUM SOLUTIONS",
    scanQRSub: "Share or bookmark our lab portal with your clinical team and peers",
    copyLinkBtn: "Copy Portal Link",
    linkCopied: "Link Copied!",
    shareWhatsAppBtn: "Share via WhatsApp",

    // Footer
    footerSlogan: "MADE WITH PRECISION, BUILT ON TRUST",
    footerThankYou: "THANK YOU FOR CHOOSING US",
    backToTop: "Back to Top",
    copyright: "All Rights Reserved © Harfoush Dental Lab",

    // Language Toggle
    switchLangText: "العربية",
    currentLangName: "English"
  }
};
