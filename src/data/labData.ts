import { DentalService, GalleryItem, VideoItem, LabFeature } from '../types';
import { LAB_CONTENT_AR, LAB_CONTENT_EN, LabContent } from './translations';
import zirconiaRestorationImg from '../assets/images/zirconia_restoration_full_1787419083062.jpg';
import anatomicalCrownsBridgeImg from '../assets/images/anatomical_crowns_bridge_1787416236010.jpg';
import dentalImplantTechImg from '../assets/images/dental_implant_tech_1787416620695.jpg';
import emaxVeneerSmileImg from '../assets/images/emax_veneer_smile_1787416743672.jpg';
import orthodonticApplianceImg from '../assets/images/orthodontic_appliance_lab_1787416874146.jpg';
import pfmCrownsMetalMarginImg from '../assets/images/pfm_crowns_metal_margin_1787417026064.jpg';
import veneerBeforeAfterImg from '../assets/images/veneer_before_after_1787417232769.jpg';
import completeDenturesImg from '../assets/images/complete_dentures_set_1787417326844.jpg';

export { LAB_CONTENT_AR, LAB_CONTENT_EN };
export const LAB_INFO = LAB_CONTENT_AR;

export const LAB_FEATURES_AR: LabFeature[] = [
  {
    id: 'tech',
    title: 'تكنولوجيا متطورة',
    subtitle: 'خراطة CAD/CAM خماسية المحاور وطباعة 3D',
    description: 'ماكينات خراطة فائقة الدقة بنسبة تفاوت أقل من 5 ميكرون مع أحدث برامج التصميم الهندسي السني Exocad و 3Shape.',
    stats: 'دقة تطابق < 5 ميكرون',
    iconName: 'Cpu'
  },
  {
    id: 'materials',
    title: 'خامات عالمية معتمدة',
    subtitle: 'أقراص زركونيا وإيماكس حيوية أصلية',
    description: 'نستخدم حصرياً خامات الزركونيا متعددة الطبقات ثلاثية الأبعاد (3D Pro) وإيماكس Ivoclar IPS e.max وتيتانيوم طبي عالي النقاء.',
    stats: '100% خامات طبية موثقة',
    iconName: 'ShieldCheck'
  },
  {
    id: 'technicians',
    title: 'فريق فنيين محترف',
    subtitle: 'خبراء خزف وفنيو أسنان معتمدون',
    description: 'يمتلك خبراؤنا مهارات متقدمة في بناء طبقات السيراميك التشريحية، التلوين الداخلي، ومحاكاة ملمس السطح الطبيعي للأسنان.',
    stats: '+15 عاماً من الخبرة والإتقان',
    iconName: 'Users'
  },
  {
    id: 'delivery',
    title: 'التزام بالمواعيد',
    subtitle: 'شحن سريع وخيارات للحالات الطارئة',
    description: 'تسليم مضمون في الموعد المحدد لجلسات المرضى، مع متابعة دقيقة للشحنات وإمكانية تنفيذ الحالات العاجلة خلال 24 ساعة.',
    stats: '99.4% نسبة الالتزام بالموعد',
    iconName: 'Clock'
  }
];

export const LAB_FEATURES_EN: LabFeature[] = [
  {
    id: 'tech',
    title: 'Advanced Technology',
    subtitle: '5-Axis CAD/CAM & 3D Printing',
    description: 'Ultra-precise milling machines operating down to 5-micron tolerances with Exocad/3Shape dental design suites.',
    stats: '< 5 µm Margin Fit',
    iconName: 'Cpu'
  },
  {
    id: 'materials',
    title: 'Premium Materials',
    subtitle: 'Certified Bio-compatible Ingot & Blanks',
    description: 'We exclusively source genuine multi-layered gradient Zirconia, Ivoclar IPS e.max, and FDA-approved medical grade titanium.',
    stats: '100% Certified Raw Stock',
    iconName: 'ShieldCheck'
  },
  {
    id: 'technicians',
    title: 'Skilled Technicians',
    subtitle: 'Master Dental Ceramic Artisans',
    description: 'Our certified master dental technicians possess deep expertise in anatomical layering, internal staining, and biomimetic micro-textures.',
    stats: '15+ Years Mastery',
    iconName: 'Users'
  },
  {
    id: 'delivery',
    title: 'On-time Delivery',
    subtitle: 'Strict Logistics & Rush Options',
    description: 'Guaranteed scheduled delivery for clinical seatings, backed by direct courier tracking and 24-hour rush capabilities.',
    stats: '99.4% On-Schedule Rate',
    iconName: 'Clock'
  }
];

export const DENTAL_SERVICES_AR: DentalService[] = [
  {
    id: 'zirconia',
    name: 'Zirconia',
    shortDesc: 'زركونيا متعددة الطبقات فائقة الشفافية ومقاومة للكسر بصلابة تصل إلى 1200 ميجاباسكال.',
    fullDesc: 'مصممة للأسنان الأمامية والخلفية، توفر تيجان الزركونيا متعددة الطبقات تدرجاً لونياً يحاكي الأسنان الطبيعية بنسبة شفافية حدية تصل إلى 49% مع متانة هيكلية فائقة.',
    indications: ['التيجان الفردية (الأمامية والخلفية)', 'الجسور طويلة المدى حتى 14 وحدة', 'حالات صك الأسنان الشديد (Bruxism)'],
    materials: 'زركونيا 3D Pro متعددة الطبقات بتدرج 4Y/5Y-PSZ',
    turnaroundDays: '2 - 3 أيام عمل',
    warranty: 'ضمان معملي 7 سنوات',
    shadeSystem: 'ألوان VITA Classical (A1-D4) و 3D-Master ودرجات التبييض Bleach',
    iconType: 'crown',
    badge: 'الأكثر طلباً',
    image: zirconiaRestorationImg
  },
  {
    id: 'emax',
    name: 'تركيبات إيماكس (E-MAX)',
    shortDesc: 'خزف ثنائي سيليكات الليثيوم IPS e.max لأعلى درجات الشفافية والجمالية الطبيعية.',
    fullDesc: 'المعيار الذهبي لجماليات الأسنان الأمامية. تمنح تركيبات IPS e.max المضغوطة والمخرطة رقمياً محاكاة حيوية لعمق المينا وانعكاس الضوء الطبيعي.',
    indications: ['التيجان الأمامية الفردية', 'حشوات Inlays & Onlays المصبوبة', 'عدسات الفينير طفيفة التحضير', 'التيجان الجزئية Table tops'],
    materials: 'خزف Ivoclar IPS e.max CAD & Press الأصلي (500 MPa)',
    turnaroundDays: '2 - 4 أيام عمل',
    warranty: 'ضمان معملي 5 سنوات',
    shadeSystem: 'جميع درجات VITA و Chromascop مع مستويات شفافية متعددة',
    iconType: 'emax',
    badge: 'المعيار التجميلي الذهبي',
    image: emaxVeneerSmileImg
  },
  {
    id: 'pfm',
    name: 'تركيبات البورسلين مع المعدن (PFM)',
    shortDesc: 'بورسلين ملتحم بالمعدن مع سبائك عالية التوافق الحيوي خالية من النيكل والبريليوم.',
    fullDesc: 'تجمع بين المتانة الميكانيكية للهياكل المعدنية المصممة بتقنية CAD/CAM مع براعة البناء اليدوي لطبقات البورسلين الفلدسباثي وحواف محكمة بدقة ميكرونية.',
    indications: ['التيجان الخلفية ذات قوى العض الشديدة', 'حواف التحضير تحت اللثوية', 'الجسور التقليدية المتعددة'],
    materials: 'سبيكة كوبالت كروم خالية من النيكل + خزف GC Initial أو Noritake EX-3',
    turnaroundDays: '3 - 5 أيام عمل',
    warranty: 'ضمان معملي 5 سنوات',
    shadeSystem: 'ألوان VITA القياسية ونظام 3D Master',
    iconType: 'pfm',
    badge: 'اعتمادية كلاسيكية',
    image: pfmCrownsMetalMarginImg
  },
  {
    id: 'veneers',
    name: 'Veneers',
    shortDesc: 'رقائق خزفية فائقة الرقة ومصممة خصيصاً لتجميل الابتسامة باحترافية.',
    fullDesc: 'تُصنّع بسماكة دقيقة تبدأ من 0.3 مم مع إضافة تفاصيل الحواف الشفافة (Mamelons) وتأثيرات الهالة الضوئية وملمس السطح العضوي المتناغم مع الشفاه وملامح الوجه.',
    indications: ['تصميم وتجميل الابتسامة (Smile Makeover)', 'إغلاق الفراغات بين الأسنان (Diastema)', 'تصبغات التتراسيكلين وعيوب المينا'],
    materials: 'خزف IPS e.max Ceram أو خزف فلدسباثي على دعامات مقاومة للحرارة',
    turnaroundDays: '3 - 5 أيام عمل',
    warranty: 'ضمان معملي 5 سنوات',
    shadeSystem: 'تحليل مخصص لدرجات الابتسامة + درجات التبييض الفائقة OM1-OM3',
    iconType: 'veneer',
    badge: 'ابتسامة هوليوود',
    image: veneerBeforeAfterImg
  },
  {
    id: 'crowns_bridges',
    name: 'Anatomical Bridges',
    shortDesc: 'تصميم تشريحي كامل بنقاط تلامس مثالية وانغلاق حفافي مانع للتسريب.',
    fullDesc: 'تصاميم رقمية ثلاثية الأبعاد تراعي الانبثاق اللثوي السليم وحركة الفك الديناميكية على المفاصل الافتراضية لضمان راحة المريض وتجنب التعديلات العيادية.',
    indications: ['التهدم الواسع للسن', 'الأسنان المعالجة لبياً (حشو عصب)', 'تعويض الأسنان المفقودة بجسور متعددة'],
    materials: 'زركونيا، سيراميك هجين، كمبوزيت مقوى، وسبائك مصبوبة',
    turnaroundDays: '2 - 3 أيام عمل',
    warranty: 'ضمان معملي 5 - 7 سنوات',
    shadeSystem: 'نطاق VITA الكامل مع تلوين وتعتيق مخصص للحواف والميازيب',
    iconType: 'crown',
    badge: 'تطابق فائق الدقة',
    image: anatomicalCrownsBridgeImg
  },
  {
    id: 'dentures',
    name: 'Removable dentures',
    shortDesc: 'أطقم فالفاست مرنة، أكريل عالي المقاومة للصدمات، وهياكل كاست ميتال جزئية.',
    fullDesc: 'مصممة لتوفير أقصى درجات الثبات والراحة أثناء المضغ والكلام، مع خامات فالفاست الحرارية المطاطية وخيارات التلوين اللثوي الطبيعي المخصص.',
    indications: ['الفقد الجزئي للأسنان', 'إعادة تأهيل الفك عديم الأسنان كلياً', 'الأجهزة الانتقالية الفورية'],
    materials: 'راتنج Valplast المرن، أكريل Lucitone 199، وسبيكة Bego Co-Cr',
    turnaroundDays: '4 - 6 أيام عمل',
    warranty: 'ضمان معملي 3 سنوات',
    shadeSystem: 'تلوين لثوي متعدد الطبقات + قوالب أسنان بمقاسات وشفافيات متنوعة',
    iconType: 'denture',
    badge: 'راحة وثبات فائق',
    image: completeDenturesImg
  },
  {
    id: 'implants',
    name: 'Dental implant',
    shortDesc: 'دعامات تيتانيوم وزركونيا مخصصة، تركيبات مثبتة ببراغي وحلول All-on-4/6.',
    fullDesc: 'حلول تعويضية متكاملة للزرعات متوافقة مع كافة الأنظمة العالمية (Straumann, Nobel Biocare, Dentium, Zimmer, Megagen, Osstem) مع تشكيل دقيق لبروفايل الانبثاق اللثوي.',
    indications: ['تيجان الزراعة الفردية', 'دعامات مخصصة هجينة من التيتانيوم والزركونيا', 'جسور الزركونيا الكاملة المثبتة بالبراغي للفك الكامل'],
    materials: 'دعامات تيتانيوم طبي صنف 5 + هياكل زركونيا متعددة الطبقات',
    turnaroundDays: '4 - 6 أيام عمل',
    warranty: 'ضمان معملي 10 سنوات',
    shadeSystem: 'تطابق لوني كامل مع إخفاء تجميلي لمنافذ البراغي',
    iconType: 'implant',
    badge: 'تيتانيوم وزركونيا',
    image: dentalImplantTechImg
  },
  {
    id: 'ortho',
    name: 'Orthodontic appliances',
    shortDesc: 'قوالب التقويم الشفاف الرقمية، حوافظ المسافة، ومثبتات الأسنان وواقيات العض.',
    fullDesc: 'تقويم شفاف مصمم رقمياً بالكامل، ومثبتات Hawley و Essix، وواقيات ليلية مزدوجة الطبقات لحالات صرير الأسنان وضيق التنفس أثناء النوم.',
    indications: ['تعديل اصطفاف الأسنان البسيط والمتوسط', 'تثبيت الأسنان بعد انتهاء علاج التقويم', 'حماية الأسنان ومفصل الفك من الصرير (Nightguards)'],
    materials: 'رقائق حرارية طبية متطورة من Erkodent و Scheu-Dental الألمانية',
    turnaroundDays: '2 - 3 أيام عمل',
    warranty: 'ضمان معملي سنة كاملة',
    shadeSystem: 'شفافية بلورية فائقة النقاء + خيارات الألوان المخصصة',
    iconType: 'ortho',
    badge: 'تقويم رقمي شفاف',
    image: orthodonticApplianceImg
  }
];

export const DENTAL_SERVICES_EN: DentalService[] = [
  {
    id: 'zirconia',
    name: 'Zirconia Crowns & Bridges',
    shortDesc: 'Ultra-translucent multi-layered monolithic & layered zirconia with extreme fracture resistance.',
    fullDesc: 'Engineered for anterior and posterior indications, our multilayered zirconia crowns offer up to 1200 MPa flexural strength coupled with 49% incisal translucency for a lifelike optical gradient.',
    indications: ['Single crowns (anterior & posterior)', 'Long-span bridges up to 14 units', 'Bruxism patients requiring high strength'],
    materials: 'Multilayer 3D Pro Zirconia (4Y-PSZ / 5Y-PSZ gradient)',
    turnaroundDays: '2 - 3 Days',
    warranty: '7 Years Lab Warranty',
    shadeSystem: 'VITA Classical (A1-D4), VITA 3D-Master & Bleach shades',
    iconType: 'crown',
    badge: 'Popular',
    image: zirconiaRestorationImg
  },
  {
    id: 'emax',
    name: 'E-MAX Restorations',
    shortDesc: 'IPS e.max lithium disilicate for unmatched natural fluorescence and opalescence.',
    fullDesc: 'The gold standard for anterior esthetics. Our pressed and CAD-milled IPS e.max lithium disilicate restorations replicate the optical depth, natural translucency, and light refraction of youthful enamel.',
    indications: ['Anterior single crowns', 'Inlays & Onlays', 'Minimal prep veneers', 'Table tops & Partial crowns'],
    materials: 'Ivoclar IPS e.max CAD & Press (500 MPa)',
    turnaroundDays: '2 - 4 Days',
    warranty: '5 Years Lab Warranty',
    shadeSystem: 'All VITA & Chromascop Shades + High/Medium/Low Opacity',
    iconType: 'emax',
    badge: 'Esthetic Gold Standard',
    image: emaxVeneerSmileImg
  },
  {
    id: 'pfm',
    name: 'PFM Restorations',
    shortDesc: 'Porcelain-Fused-to-Metal with high biocompatibility and feldspathic layering.',
    fullDesc: 'Proven clinical longevity combining the mechanical strength of custom CAD-cast cobalt-chrome alloys with handcrafted porcelain layering and micro-etched margin collars.',
    indications: ['Posterior crowns with high occlusal load', 'Subgingival preparation margins', 'Traditional bridge frameworks'],
    materials: 'Nickel & Beryllium Free Co-Cr Alloy + GC Initial / Noritake EX-3 Porcelain',
    turnaroundDays: '3 - 5 Days',
    warranty: '5 Years Lab Warranty',
    shadeSystem: 'VITA Classical Standard & 3D Master',
    iconType: 'pfm',
    badge: 'Classic Reliability',
    image: pfmCrownsMetalMarginImg
  },
  {
    id: 'veneers',
    name: 'Veneers',
    shortDesc: 'Ultra-thin custom laminate porcelain veneers for stunning smile makeovers.',
    fullDesc: 'Custom crafted as thin as 0.3mm with hand-layered incisal halos, mamelons, and surface micro-texture designed to mirror natural tooth morphology and light dynamics.',
    indications: ['Smile design & cosmetic makeovers', 'Diastema closure', 'Tetracycline staining & enamel hypoplasia'],
    materials: 'IPS e.max Ceram / Feldspathic Refractory Die Porcelain',
    turnaroundDays: '3 - 5 Days',
    warranty: '5 Years Lab Warranty',
    shadeSystem: 'Custom Smile Shade Analysis + Bleach Shades OM1-OM3',
    iconType: 'veneer',
    badge: 'Hollywood Smile',
    image: veneerBeforeAfterImg
  },
  {
    id: 'crowns_bridges',
    name: 'Crowns & Bridges',
    shortDesc: 'Full anatomical monolithic & layered options with precision marginal seal.',
    fullDesc: 'Full contour digital designs featuring optimized anatomical contact points, correct emergence profiles, and harmonious occlusion checked through dynamic digital articulators.',
    indications: ['Extensive tooth structure loss', 'Endodontically treated teeth', 'Multi-unit replacement bridges'],
    materials: 'Zirconia, Hybrid Ceramic, Composite & Cast Alloys',
    turnaroundDays: '2 - 3 Days',
    warranty: '5 - 7 Years Lab Warranty',
    shadeSystem: 'Full VITA Range with Custom Characterization Staining',
    iconType: 'crown',
    badge: 'Precision Fit',
    image: anatomicalCrownsBridgeImg
  },
  {
    id: 'dentures',
    name: 'Dentures',
    shortDesc: 'Flexible Valplast, high-impact acrylic & cast partial chrome cobalt dentures.',
    fullDesc: 'Engineered for comfort, phonetics, and retention. We provide premium thermo-elastic flexible partials, CAD-designed cast metal skeletons, and characterized full dentures.',
    indications: ['Partially edentulous arches', 'Fully edentulous rehabilitation', 'Immediate transition appliances'],
    materials: 'Valplast Flexible Resin, Lucitone 199 High-Impact Acrylic, Bego Co-Cr',
    turnaroundDays: '4 - 6 Days',
    warranty: '3 Years Lab Warranty',
    shadeSystem: 'Gingival Staining Systems + Standard Tooth Molds',
    iconType: 'denture',
    badge: 'Comfort & Retention',
    image: completeDenturesImg
  },
  {
    id: 'implants',
    name: 'Implant Restorations',
    shortDesc: 'Custom titanium & zirconia abutments, screw-retained & All-on-4/6 solutions.',
    fullDesc: 'Comprehensive implant prosthetic solutions compatible with all major implant platforms (Straumann, Nobel Biocare, Dentium, Zimmer, Megagen, Osstem) with custom emergence profiles.',
    indications: ['Single-unit implant crowns', 'Custom titanium & hybrid zirconia abutments', 'Full-arch screw-retained zirconia hybrid bridges'],
    materials: 'Medical Grade V Titanium Abutments + Multilayer Zirconia Structure',
    turnaroundDays: '4 - 6 Days',
    warranty: '10 Years Lab Warranty',
    shadeSystem: 'Full Custom Shade & Screw Hole Esthetic Masking',
    iconType: 'implant',
    badge: 'Titanium & Zirconia',
    image: dentalImplantTechImg
  },
  {
    id: 'ortho',
    name: 'Orthodontic Appliances',
    shortDesc: 'Clear aligners, digital study models, retainers, and bite splints.',
    fullDesc: 'Digital thermoformed clear aligners, Hawley and Essix retainers, dual-laminate nightguards, and sleep apnea splints fabricated from pressure-molded medical polymers.',
    indications: ['Minor to moderate tooth alignment', 'Post-orthodontic retention', 'Bruxism & TMJ relief splints'],
    materials: 'Erkodent / Scheu-Dental Medical Grade Thermoforming Foils',
    turnaroundDays: '2 - 3 Days',
    warranty: '1 Year Lab Warranty',
    shadeSystem: 'Crystal Clear Transparent & Custom Colors/Prints',
    iconType: 'ortho',
    badge: 'Digital CAD Aligners',
    image: orthodonticApplianceImg
  }
];

export const GALLERY_CASES_AR: GalleryItem[] = [
  {
    id: 'case-1',
    title: 'جسر زركونيا أمامي 6 وحدات',
    category: 'zirconia',
    categoryLabel: 'زركونيا',
    material: 'زركونيا 3D Pro متعددة الطبقات',
    shade: 'VITA Bleach BL2',
    units: '6 وحدات (من السن 13 إلى 23)',
    description: 'جسر زركونيا متجانس عالي الشفافية مع تشكيل تفاصيل الحواف الشفافة وتأثير هالة طبيعي يحاكي الأسنان الطبيعية.',
    image: zirconiaRestorationImg,
    clinicalNotes: 'حالة تعويض قواطع مركزية مفقودة مع تشكيل بروفايل انبثاق مثالي للأنسجة الرخوة ومحاذاة خط الابتسامة.'
  },
  {
    id: 'case-2',
    title: 'عدسات فينير إيماكس فائقة الرقة',
    category: 'veneers',
    categoryLabel: 'فينير',
    material: 'IPS e.max Press HT عالي الشفافية',
    shade: 'VITA A1 مع شفافية حدية طبيعية',
    units: '8 وحدات (من السن 14 إلى 24)',
    description: 'عدسات سيراميك بسماكة 0.3 مم دون برد جائر لمينا الأسنان لتناسق الابتسامة وإغلاق الفلجات.',
    image: veneerBeforeAfterImg,
    clinicalNotes: 'ملمس سطحي يدوي يماثل الخطوط الأفقية الدقيقة للمينا الطبيعية لتعكس الضوء بشكل واقعي.'
  },
  {
    id: 'case-3',
    title: 'تركيبة زراعة كاملة مثبتة ببراغي All-on-6',
    category: 'implants',
    categoryLabel: 'زراعة الأسنان',
    material: 'بار تيتانيوم CAD مخرط + زركونيا متجانسة',
    shade: 'VITA 3D Master 1M1 مع كمبوزيت لثوي وردي',
    units: 'فك علوي كامل All-on-6',
    description: 'إعادة تأهيل شاملة للفك العلوي باستخدام هيكل تيتانيوم مخصص مع تلوين لثوي واقعي للأنسجة.',
    image: dentalImplantTechImg,
    clinicalNotes: 'تم التحقق من انطباق الهيكل بدون أي إجهاد ومواقع فتحات البراغي في الناحية الحنكية غير المرئية.'
  },
  {
    id: 'case-4',
    title: 'تاج زركونيا لضرس خلفي مع تلوين الميازيب',
    category: 'zirconia',
    categoryLabel: 'زركونيا',
    material: 'زركونيا صلبة عالية المقاومة (1200 MPa)',
    shade: 'VITA A3 مع تلوين الميازيب التشريحية',
    units: 'تاج خلفي فردي (الضرس 46)',
    description: 'تشريح إطباقي دقيق مع تلوين التجاويف التطورية لتحمل قوى مضغ تتجاوز 800 نيوتن.',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80',
    clinicalNotes: 'الفراغ الحفافي أقل من 15 ميكرون مع تطابق تام في الإطباق دون حاجة لأي تعديل بالعيادة.'
  },
  {
    id: 'case-5',
    title: 'حشوة إيماكس مصبوبة مع تاج أمامي',
    category: 'emax',
    categoryLabel: 'إيماكس',
    material: 'Ivoclar IPS e.max CAD',
    shade: 'VITA B1 منخفض الشفافية',
    units: '3 وحدات',
    description: 'ترميم محافظ يحافظ على بنية السن الطبيعية المتبقية مع قوة التصاق حيوية ممتازة.',
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80',
    clinicalNotes: 'خزف زجاجي مشع يحاكي الأسنان الطبيعية المجاورة تحت مختلف درجات الإضاءة.'
  },
  {
    id: 'case-6',
    title: 'تصميم ابتسامة علوية كاملة وعدسات خزفية',
    category: 'veneers',
    categoryLabel: 'فينير',
    material: 'خزف فلدسباثي طبقات يدوية',
    shade: 'درجة تبييض مخصصة BL1',
    units: '10 وحدات أمامية',
    description: 'عمل معملي حرفي يتميز بتأثيرات بصرية متدرجة ومحاذاة زوايا الأسنان لابتسامة متوازنة وجذابة.',
    image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=800&q=80',
    clinicalNotes: 'تم نقل الشمع التشخيصي بدقة تامة إلى الخزف النهائي عبر مصفوفات السيليكون المعملية.'
  }
];

export const GALLERY_CASES_EN: GalleryItem[] = [
  {
    id: 'case-1',
    title: 'Anterior 6-Unit Zirconia Bridge',
    category: 'zirconia',
    categoryLabel: 'Zirconia',
    material: '3D Pro Multilayer Zirconia',
    shade: 'VITA Bleach BL2',
    units: '6 Units (13 to 23)',
    description: 'High-translucency monolithic zirconia bridge with individualized mamelon characterization and natural incisal halo effect.',
    image: zirconiaRestorationImg,
    clinicalNotes: 'Case presented with severe missing central incisors; delivered optimal soft tissue emergence profile and harmonious smile line.'
  },
  {
    id: 'case-2',
    title: 'Ultra-Thin E-MAX Laminate Veneers',
    category: 'veneers',
    categoryLabel: 'Veneers',
    material: 'IPS e.max Press HT',
    shade: 'VITA A1 with subtle incisal translucency',
    units: '8 Units (14 to 24)',
    description: 'Micro-prep 0.3mm ceramic veneers providing smile harmonization and diastema closure without extensive enamel reduction.',
    image: veneerBeforeAfterImg,
    clinicalNotes: 'Artisan hand-layered texture with organic horizontal perikymata lines reflecting light naturally under direct flash.'
  },
  {
    id: 'case-3',
    title: 'Full Arch Screw-Retained Implant Hybrid',
    category: 'implants',
    categoryLabel: 'Implants',
    material: 'Pre-milled Titanium Bar + Monolithic Zirconia',
    shade: 'VITA 3D Master 1M1 with Pink Gingival Composite',
    units: 'Upper All-on-6 Arch',
    description: 'Complete maxillary rehabilitation using customized CAD titanium interface with tissue-colored pink porcelain characterization.',
    image: dentalImplantTechImg,
    clinicalNotes: 'Passive fit verified with verified plaster index; screw access holes situated precisely in non-esthetic palatal areas.'
  },
  {
    id: 'case-4',
    title: 'Molar Zirconia Crown with Micro-Staining',
    category: 'zirconia',
    categoryLabel: 'Zirconia',
    material: 'High-Strength Monolithic Zirconia (1200 MPa)',
    shade: 'VITA A3 with fissure staining',
    units: 'Single Posterior Crown (#46)',
    description: 'Accurate anatomical occlusal anatomy with micro-stained developmental grooves designed to withstand 800N chewing force.',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80',
    clinicalNotes: 'Marginal gap measured under 15 microns with zero occlusal adjustments required at clinical chairside.'
  },
  {
    id: 'case-5',
    title: 'IPS E-MAX Anterior Inlay & Crown Combo',
    category: 'emax',
    categoryLabel: 'E-Max',
    material: 'Ivoclar IPS e.max CAD',
    shade: 'VITA B1 Low Translucency',
    units: '3 Units',
    description: 'Conservative restoration preserving remaining sound tooth structure with biomimetic bonding strength.',
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80',
    clinicalNotes: 'Fluorescent glass-ceramic seamlessly mimics adjacent natural teeth across diverse lighting spectrums.'
  },
  {
    id: 'case-6',
    title: 'Maxillary Smile Design & Veneer Artistry',
    category: 'veneers',
    categoryLabel: 'Veneers',
    material: 'Refractory Hand-Layered Feldspathic Ceramic',
    shade: 'Custom BL1 Bleach',
    units: '10 Anterior Units',
    description: 'Artisan laboratory case featuring custom incisal halos, individual tooth tilt alignment, and lifelike depth.',
    image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=800&q=80',
    clinicalNotes: 'Pre-op diagnostic wax-up translated seamlessly into final ceramic via precision silicone matrices.'
  }
];

export const SHOWREEL_VIDEOS_AR: VideoItem[] = [
  {
    id: 'showreel-main',
    title: 'الدقة في كل تفصيلة - جولة شاملة في معمل حرفوش',
    category: 'جولة المعمل الرئيسية',
    duration: '2:15',
    thumbnail: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-dentist-working-with-teeth-models-42646-large.mp4',
    description: 'نظرة متكاملة داخل معمل حرفوش بالعاشر من رمضان: من استقبال ملفات المسح الرقمي وتصميم Exocad وحتى الخراطة والتشطيب الخزفي اليدوي.'
  },
  {
    id: 'vid-cad',
    title: 'مراحل الخراطة الرقمية خماسية المحاور CAD/CAM',
    category: 'الخراطة الرقمية',
    duration: '1:45',
    thumbnail: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-detail-of-a-dental-tool-drilling-a-tooth-mold-42643-large.mp4',
    description: 'خراطة سريعة فائقة الدقة لأقراص الزركونيا متعددة الطبقات مع معايرة آلية للأدوات لضمان أقل نسبة تفاوت.'
  },
  {
    id: 'vid-ceramic',
    title: 'بناء طبقات الخزف والتلوين الداخلي اليدوي',
    category: 'الحرفية اليدوية',
    duration: '2:05',
    thumbnail: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-dentist-examining-dental-mold-42645-large.mp4',
    description: 'خبير الخزف يضع طبقات المينا الدقيقة واللمسات الضوئية لمحاكاة الأسنان الطبيعية بأعلى درجات الواقعية.'
  },
  {
    id: 'vid-3dprint',
    title: 'طباعة النماذج والدايز ثلاثية الأبعاد بدقة ميكرونية',
    category: 'الطباعة ثلاثية الأبعاد',
    duration: '1:20',
    thumbnail: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-close-up-of-a-dentist-handling-dental-impressions-42647-large.mp4',
    description: 'طباعة SLA عالية الدقة مع قوالب دايز قابلة للفك لضمان فحص ومطابقة حواف التركيبات قبل التسليم.'
  },
  {
    id: 'vid-inspection',
    title: 'فحص الجودة المجهري وتدقيق الحواف',
    category: 'مراقبة الجودة',
    duration: '1:55',
    thumbnail: 'https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-dentist-working-with-teeth-models-42646-large.mp4',
    description: 'فحص مجهري مكبّر 20x لكل تركيبة للتحقق من سلامة الحواف، ونقاط التلامس، ونعومة الصقل النهائي.'
  }
];

export const SHOWREEL_VIDEOS_EN: VideoItem[] = [
  {
    id: 'showreel-main',
    title: 'Precision in Every Detail - Full Lab Tour',
    category: 'Showreel Feature',
    duration: '2:15',
    thumbnail: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-dentist-working-with-teeth-models-42646-large.mp4',
    description: 'Take an inside look at Harfoush Dental Lab in 10th of Ramadan City: from Exocad digital scanning to 5-axis zirconia milling and artisan ceramic layering.'
  },
  {
    id: 'vid-cad',
    title: '5-Axis CAD/CAM Milling Process',
    category: 'Digital Milling',
    duration: '1:45',
    thumbnail: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-detail-of-a-dental-tool-drilling-a-tooth-mold-42643-large.mp4',
    description: 'High-speed wet and dry CNC milling of multilayered gradient zirconia disc blocks with automated tool calibration.'
  },
  {
    id: 'vid-ceramic',
    title: 'Artisan Ceramic Layering & Staining',
    category: 'Hand Craftsmanship',
    duration: '2:05',
    thumbnail: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-dentist-examining-dental-mold-42645-large.mp4',
    description: 'Master ceramist delicately applying micro-layers of enamel porcelain, opalescent lustres, and custom characterization.'
  },
  {
    id: 'vid-3dprint',
    title: '3D Printed Working Models & Dies',
    category: '3D Prototyping',
    duration: '1:20',
    thumbnail: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-close-up-of-a-dentist-handling-dental-impressions-42647-large.mp4',
    description: 'High-resolution stereolithography (SLA) printing with removable stump dies ensuring sub-micron margin checks.'
  },
  {
    id: 'vid-inspection',
    title: 'Microscopic Quality Control & Fit Verification',
    category: 'Quality Assurance',
    duration: '1:55',
    thumbnail: 'https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-dentist-working-with-teeth-models-42646-large.mp4',
    description: 'Every crown inspected under 20x stereo magnification for margin integrity, contact tightness, and glaze smoothness.'
  }
];

export const QUALITY_STANDARDS_AR = [
  { title: 'إغلاق حفافي أقل من 15 ميكرون', desc: 'يمنع التسرب الدقيق والتسوس الثانوي بفضل الخراطة الرقمية عالية الدقة.' },
  { title: 'خامات حيوية معتمدة دولياً', desc: 'أقراص وسيراميك أصلي حاصل على شهادات CE و FDA من Ivoclar و Aidite و Noritake و GC.' },
  { title: 'فحص جودة مزدوج مستقل', desc: 'تخضع كل حالة لخطوتين مستقلتين من فحص الجودة المجهري بواسطة كبار الفنيين.' },
  { title: 'تنسيق مباشر عبر واتساب مع العيادة', desc: 'إرسال صور وفيديوهات الحالة ومناقشة درجات اللون والتعديلات في الوقت الفعلي.' }
];

export const QUALITY_STANDARDS_EN = [
  { title: 'Sub-15 Micron Margin Seal', desc: 'Prevents microleakage and secondary caries with precision CAD/CAM milling.' },
  { title: 'Certified Bio-Materials Only', desc: 'CE and FDA-cleared genuine blanks from Ivoclar, Aidite, Noritake, and GC.' },
  { title: 'Double Quality Verification', desc: 'Every case undergoes two independent master technician inspection steps.' },
  { title: 'Clinic-to-Lab Direct WhatsApp Sync', desc: 'Real-time photos, video reviews, and digital shade adjustments.' }
];

// Fallback legacy exports
export const LAB_FEATURES = LAB_FEATURES_AR;
export const DENTAL_SERVICES = DENTAL_SERVICES_AR;
export const GALLERY_CASES = GALLERY_CASES_AR;
export const SHOWREEL_VIDEOS = SHOWREEL_VIDEOS_AR;
export const QUALITY_STANDARDS = QUALITY_STANDARDS_AR;
