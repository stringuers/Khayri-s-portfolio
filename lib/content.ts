import type { Currency, Locale, LocalizedString } from "@/lib/i18n";

export type ProgramSlug = "hyrox" | "conditioning" | "les-mills" | "lifestyle";
export type ResultCategory = "weight-loss" | "muscle-gain" | "performance";

export const brand = {
  name: "KILLA Performance",
  person: "Khayri Kilani",
  handle: "KILLA",
  tagline: {
    en: "Science. Sport. Discipline.",
    fr: "Science. Sport. Discipline.",
    ar: "العلم. الرياضة. الانضباط.",
  },
  email: "kileni.khairi@gmail.com",
  phoneKsa: "+966 598904113",
  whatsapp: "+216 55596459",
  whatsappUrl: "https://wa.me/21655596459",
  instagram: "https://www.instagram.com/kileni.khairi_63/",
  tiktok: "https://www.tiktok.com/",
  linkedin: "https://www.linkedin.com/in/khairi-kileni-917014323/",
};

export const navItems = [
  { href: "", label: { en: "Home", fr: "Accueil", ar: "الرئيسية" } },
  { href: "/about", label: { en: "About", fr: "Parcours", ar: "عن خيري" } },
  { href: "/programs", label: { en: "Programs", fr: "Programmes", ar: "البرامج" } },
  { href: "/results", label: { en: "Results", fr: "Resultats", ar: "النتائج" } },
  { href: "/pricing", label: { en: "Pricing", fr: "Tarifs", ar: "الاسعار" } },
];

export const homeCopy = {
  heroKicker: {
    en: "Physical preparation. Coaching. Competition.",
    fr: "Preparation physique. Coaching. Competition.",
    ar: "اعداد بدني. تدريب. منافسة.",
  },
  heroTitle: {
    en: "The athlete as a performance system.",
    fr: "L'athlete comme systeme de performance.",
    ar: "الرياضي كنظام اداء متكامل.",
  },
  heroBody: {
    en: "Science-based coaching by Khayri Kilani for Hyrox preparation, functional conditioning, group training, and sustainable lifestyle change across Saudi Arabia, Tunisia, and online.",
    fr: "Coaching fonde sur la science avec Khayri Kilani pour la preparation Hyrox, le conditioning fonctionnel, les cours collectifs et le changement durable en Arabie saoudite, en Tunisie et en ligne.",
    ar: "تدريب مبني على العلم مع خيري الكيلاني لتحضير Hyrox، اللياقة الوظيفية، التدريب الجماعي، والتغيير المستدام في السعودية وتونس وعبر الانترنت.",
  },
  trust: [
    { label: { en: "Master's", fr: "Master", ar: "ماجستير" }, value: { en: "Physical Preparation", fr: "Preparation physique", ar: "الاعداد البدني" } },
    { label: { en: "NASM", fr: "NASM", ar: "NASM" }, value: { en: "Certified Personal Trainer", fr: "Coach personnel certifie", ar: "مدرب شخصي معتمد" } },
    { label: { en: "Les Mills", fr: "Les Mills", ar: "Les Mills" }, value: { en: "BODY PUMP, RPM, GRIT, Sprint", fr: "BODY PUMP, RPM, GRIT, Sprint", ar: "BODY PUMP, RPM, GRIT, Sprint" } },
    { label: { en: "Combat sport", fr: "Sport de combat", ar: "رياضة قتالية" }, value: { en: "3rd Dan Taekwondo black belt", fr: "Ceinture noire 3e Dan Taekwondo", ar: "حزام اسود دان 3 تايكواندو" } },
  ],
};

export const biography = {
  intro: {
    en: "Khayri Kilani is a Tunisian coach based in Riyadh, combining formal physical education, a professional Master's in Physical Preparation, personal training certifications, group fitness instruction, football academy coaching, and combat-sport discipline.",
    fr: "Khayri Kilani est un coach tunisien base a Riyad, combinant education physique, Master professionnel en preparation physique, certifications de coaching, cours collectifs, football academy et discipline des sports de combat.",
    ar: "خيري الكيلاني مدرب تونسي مقيم في الرياض، يجمع بين التربية البدنية، ماجستير مهني في الاعداد البدني، شهادات التدريب الشخصي، التدريب الجماعي، تدريب كرة القدم، وانضباط رياضات القتال.",
  },
  story: {
    en: "Born in Kairouan, Khayri's path moved from sport education to applied coaching: California Gym, academy football, physical education teaching, advanced preparation studies, and coaching clients in Saudi Arabia. The KILLA Performance platform turns that path into a clear method: assess, plan, execute, track, adapt.",
    fr: "Ne a Kairouan, Khayri a construit son parcours entre education sportive et coaching applique: California Gym, football academy, enseignement de l'EPS, etudes avancees en preparation physique et clients en Arabie saoudite. KILLA Performance traduit ce parcours en methode claire: evaluer, planifier, executer, suivre, adapter.",
    ar: "ولد خيري في القيروان، وانتقل مساره من التعليم الرياضي الى التدريب العملي: California Gym، اكاديمية كرة القدم، تدريس التربية البدنية، دراسات متقدمة في الاعداد البدني، وتدريب العملاء في السعودية. منصة KILLA Performance تحول هذا المسار الى منهج واضح: تقييم، تخطيط، تنفيذ، تتبع، تعديل.",
  },
};

export const education = [
  {
    period: "2021-2023",
    place: "Manouba, Tunisia",
    title: {
      en: "National Professional Master's Degree - Physical Preparation",
      fr: "Master professionnel national - Preparation physique",
      ar: "ماجستير مهني وطني - الاعداد البدني",
    },
  },
  {
    period: "2019-2021",
    place: "Ksar Said, Tunisia",
    title: {
      en: "National Bachelor's Degree in Physical Education",
      fr: "Licence nationale en education physique",
      ar: "اجازة وطنية في التربية البدنية",
    },
    body: {
      en: "Higher Institute of Sport and Physical Education - Ksar Said",
      fr: "Institut Superieur du Sport et de l'Education Physique - Ksar Said",
      ar: "المعهد العالي للرياضة والتربية البدنية - قصر سعيد",
    },
  },
  {
    period: "2018-2019",
    place: "Kairouan, Tunisia",
    title: {
      en: "Baccalaureate in Sports",
      fr: "Baccalaureat Sport",
      ar: "باكالوريا رياضة",
    },
    body: {
      en: "Kairouan Sports High School",
      fr: "Lycee sportif de Kairouan",
      ar: "المعهد الرياضي بالقيروان",
    },
  },
];

export const certifications = {
  professional: [
    "NASM Certified Personal Trainer",
    "Certified Personal Fitness Trainer - IFBB / ISSA affiliated",
    "Physical Preparation Certificate - Hubert Richard, AFRG Institute Sousse",
    "Adapted Physical Activity Certificate - Higher Institute of Sport and Physical Education Ksar Said",
    "Muscle Strengthening Theory Certificate - Higher Institute of Sport and Physical Education Ksar Said",
    "Mass Aerobics Course Certificate - Higher Institute of Sport and Physical Education Ksar Said",
    "HBX Certified Instructor - MOVE / BOXING / FUSION",
    "3rd Dan Black Belt in Taekwondo - World Taekwondo Federation",
  ],
  lesMills: ["BODY PUMP", "RPM", "GRIT", "Sprint"],
};

export const timeline = [
  {
    period: "2016-2020",
    title: { en: "Fitness Coach, California Gym", fr: "Fitness Coach, California Gym", ar: "مدرب لياقة، California Gym" },
    body: { en: "Group classes, assessments, personalized training, weight-loss and muscle-gain coaching.", fr: "Cours collectifs, evaluations, coaching personnalise, perte de poids et prise de muscle.", ar: "حصص جماعية، تقييمات، تدريب شخصي، خسارة وزن وبناء عضل." },
  },
  {
    period: "2017-2021",
    title: { en: "Taekwondo Coach, Olympique Kairouan", fr: "Coach Taekwondo, Olympique Kairouan", ar: "مدرب تايكواندو، Olympique Kairouan" },
    body: { en: "Children, youth, and adult training with competition preparation.", fr: "Entrainement enfants, jeunes et adultes avec preparation competition.", ar: "تدريب اطفال وشباب وكبار مع تحضير للمنافسات." },
  },
  {
    period: "2021-2022",
    title: { en: "Football Coach, Stade Tunisien Academy", fr: "Coach football, Stade Tunisien Academy", ar: "مدرب كرة قدم، اكاديمية Stade Tunisien" },
    body: { en: "Minime A category coaching, technical feedback, and player development.", fr: "Encadrement Minime A, feedback technique et developpement joueur.", ar: "تدريب فئة Minime A، ملاحظات فنية وتطوير اللاعبين." },
  },
  {
    period: "Current",
    title: { en: "Personal and online coaching, Saudi Arabia", fr: "Coaching personnel et en ligne, Arabie saoudite", ar: "تدريب شخصي وعبر الانترنت، السعودية" },
    body: { en: "Riyadh-based coaching for performance, body recomposition, and accountability.", fr: "Coaching base a Riyad pour performance, recomposition corporelle et suivi.", ar: "تدريب من الرياض للاداء، تحسين تركيب الجسم، والمتابعة." },
  },
];

export const programs: Array<{
  slug: ProgramSlug;
  name: LocalizedString;
  kicker: LocalizedString;
  summary: LocalizedString;
  audience: LocalizedString;
  method: LocalizedString[];
  includes: LocalizedString[];
  proofNote: LocalizedString;
  image: string;
}> = [
  {
    slug: "hyrox",
    name: { en: "Hyrox Preparation", fr: "Preparation Hyrox", ar: "تحضير Hyrox" },
    kicker: { en: "Race-specific structure", fr: "Structure specifique course", ar: "هيكلة خاصة بالسباق" },
    summary: { en: "Periodized coaching for first-time and competitive Hyrox athletes: running capacity, station technique, sled work, carries, wall balls, simulation testing, and recovery.", fr: "Coaching periodise pour debutants et athletes Hyrox competitifs: course, technique stations, sled, carries, wall balls, tests simulation et recuperation.", ar: "تدريب دوري للمبتدئين والمتنافسين في Hyrox: الجري، تقنية المحطات، السحب والدفع، الحمل، wall balls، اختبارات محاكاة واستشفاء." },
    audience: { en: "For athletes who want a technical preparation block, not random hard sessions.", fr: "Pour athletes qui veulent un bloc technique, pas des seances dures au hasard.", ar: "للرياضيين الذين يريدون تحضيرا تقنيا وليس حصصا عشوائية شاقة." },
    method: [
      { en: "Assess current running, strength endurance, and station limitations.", fr: "Evaluer course, endurance de force et limites par station.", ar: "تقييم الجري، تحمل القوة، وحدود كل محطة." },
      { en: "Build 6-12 week blocks around progressive overload and race sequencing.", fr: "Construire des blocs 6-12 semaines selon surcharge progressive et ordre course.", ar: "بناء كتل 6-12 اسبوعا وفق التدرج وتسلسل السباق." },
      { en: "Track split times, perceived effort, and recovery markers.", fr: "Suivre splits, effort percu et recuperation.", ar: "تتبع الازمنة الجزئية، الجهد المدرك، وعلامات الاستشفاء." },
    ],
    includes: [
      { en: "Race profile assessment", fr: "Evaluation profil course", ar: "تقييم ملف السباق" },
      { en: "Station technique and simulation days", fr: "Technique stations et jours simulation", ar: "تقنية المحطات ومحاكاة السباق" },
      { en: "Online or small-group format", fr: "Format en ligne ou petit groupe", ar: "اونلاين او مجموعة صغيرة" },
    ],
    proofNote: { en: "Hyrox race and simulation data should be added only after verified by Khayri.", fr: "Les donnees Hyrox doivent etre ajoutees seulement apres verification par Khayri.", ar: "تضاف بيانات Hyrox فقط بعد توثيقها من خيري." },
    image: "/media/hyrox-placeholder.svg",
  },
  {
    slug: "conditioning",
    name: { en: "CrossFit-style Conditioning", fr: "Conditioning type CrossFit", ar: "لياقة وظيفية عالية الشدة" },
    kicker: { en: "Strength plus work capacity", fr: "Force plus capacite de travail", ar: "قوة وسعة عمل" },
    summary: { en: "Functional conditioning built around strength, skill, metabolic work, mobility, and measurable progression without implying official CrossFit affiliation.", fr: "Conditioning fonctionnel autour de force, technique, metabolique, mobilite et progression mesurable sans affiliation officielle CrossFit.", ar: "لياقة وظيفية مبنية على القوة، المهارة، العمل الايضي، الحركة، والتقدم القابل للقياس دون ادعاء ارتباط رسمي ب CrossFit." },
    audience: { en: "For trained clients who enjoy varied, intense work and need a safer structure.", fr: "Pour clients actifs aimant l'intensite variee avec structure plus sure.", ar: "للمتدربين الذين يحبون التنوع والشدة مع بنية اكثر امانا." },
    method: [
      { en: "Screen movement quality and training age.", fr: "Evaluer qualite mouvement et experience.", ar: "فحص جودة الحركة والخبرة التدريبية." },
      { en: "Balance strength, engine, skill, and recovery exposure.", fr: "Equilibrer force, cardio, technique et recuperation.", ar: "موازنة القوة، القدرة الهوائية، المهارة، والاستشفاء." },
      { en: "Use repeatable benchmarks rather than vague intensity.", fr: "Utiliser des benchmarks repetables plutot qu'une intensite vague.", ar: "استخدام اختبارات قابلة للاعادة بدل الشدة غير المحددة." },
    ],
    includes: [
      { en: "Strength and metcon programming", fr: "Programmation force et metcon", ar: "برمجة قوة و metcon" },
      { en: "Technique constraints and scaling", fr: "Contraintes techniques et adaptations", ar: "تعديلات تقنية وتدرج" },
      { en: "Progress checks", fr: "Points de progression", ar: "متابعة التقدم" },
    ],
    proofNote: { en: "Performance results must be attached to consented case studies before publishing.", fr: "Les resultats doivent etre lies a des cas consentis avant publication.", ar: "تنشر النتائج فقط ضمن حالات موثقة وموافق عليها." },
    image: "/media/conditioning-placeholder.svg",
  },
  {
    slug: "les-mills",
    name: { en: "Les Mills Programs", fr: "Programmes Les Mills", ar: "برامج Les Mills" },
    kicker: { en: "Certified group formats", fr: "Formats collectifs certifies", ar: "صيغ جماعية معتمدة" },
    summary: { en: "BODY PUMP, RPM, GRIT, and Sprint experience from Khayri's certified instructor background. Current commercial licensing should be confirmed before final launch copy.", fr: "Experience BODY PUMP, RPM, GRIT et Sprint issue du parcours instructeur certifie de Khayri. Le statut de licence commerciale doit etre confirme avant publication finale.", ar: "خبرة BODY PUMP و RPM و GRIT و Sprint من خلفية خيري كمدرب معتمد. يجب تأكيد الترخيص التجاري الحالي قبل النسخة النهائية." },
    audience: { en: "For clients who respond to structured class energy and coached pacing.", fr: "Pour clients motives par energie collective et rythme encadre.", ar: "للعملاء الذين يناسبهم ايقاع الحصص الجماعية المنظمة." },
    method: [
      { en: "Match class intensity to current capacity.", fr: "Adapter intensite au niveau actuel.", ar: "مطابقة الشدة مع القدرة الحالية." },
      { en: "Coach positions, tempo, and load selection.", fr: "Encadrer positions, tempo et choix charges.", ar: "تدريب الوضعيات، الايقاع، واختيار الحمل." },
      { en: "Use group energy while protecting technique.", fr: "Utiliser energie groupe tout en protegeant la technique.", ar: "استخدام طاقة المجموعة مع حماية التقنية." },
    ],
    includes: [
      { en: "BODY PUMP / RPM / GRIT / Sprint readiness", fr: "Preparation BODY PUMP / RPM / GRIT / Sprint", ar: "جاهزية BODY PUMP / RPM / GRIT / Sprint" },
      { en: "Technique coaching", fr: "Coaching technique", ar: "تدريب تقني" },
      { en: "Studio or group-session planning", fr: "Planification studio ou groupe", ar: "تخطيط استوديو او مجموعة" },
    ],
    proofNote: { en: "Trademarked class names are based on CV certifications and require final licensing confirmation.", fr: "Les noms marques sont bases sur les certifications CV et demandent confirmation licence finale.", ar: "اسماء البرامج التجارية مبنية على شهادات السيرة وتحتاج تأكيد ترخيص نهائي." },
    image: "/media/lesmills-placeholder.svg",
  },
  {
    slug: "lifestyle",
    name: { en: "Lifestyle Coaching", fr: "Coaching Lifestyle", ar: "تدريب نمط الحياة" },
    kicker: { en: "Sustainable body recomposition", fr: "Recomposition durable", ar: "تغيير مستدام للجسم" },
    summary: { en: "Online or hybrid coaching for fat loss, muscle gain, general fitness, and consistency: training, nutrition guidance, check-ins, and accountability without medical claims.", fr: "Coaching en ligne ou hybride pour perte de graisse, prise de muscle, forme generale et regularite: entrainement, conseils nutrition, check-ins et responsabilite sans promesses medicales.", ar: "تدريب اونلاين او هجين لخسارة الدهون، بناء العضلات، اللياقة العامة، والاستمرارية: تدريب، ارشاد غذائي، متابعة ومحاسبة دون وعود طبية." },
    audience: { en: "For busy professionals who need direction, feedback, and a plan they can follow.", fr: "Pour professionnels occupes ayant besoin de direction, feedback et plan applicable.", ar: "للمهنيين المشغولين الذين يحتاجون توجيها ومتابعة وخطة قابلة للتطبيق." },
    method: [
      { en: "Clarify goals, constraints, equipment, and schedule.", fr: "Clarifier objectifs, contraintes, materiel et horaire.", ar: "تحديد الاهداف، القيود، المعدات، والجدول." },
      { en: "Create a plan around adherence and measurable habits.", fr: "Creer plan autour adherence et habitudes mesurables.", ar: "بناء خطة حول الالتزام والعادات القابلة للقياس." },
      { en: "Adapt weekly based on feedback and progress.", fr: "Adapter chaque semaine selon feedback et progression.", ar: "تعديل اسبوعي حسب الملاحظات والتقدم." },
    ],
    includes: [
      { en: "Personalized training plan", fr: "Plan entrainement personnalise", ar: "خطة تدريب شخصية" },
      { en: "Nutrition guidance and check-ins", fr: "Conseils nutrition et check-ins", ar: "ارشاد غذائي ومتابعة" },
      { en: "WhatsApp accountability", fr: "Suivi WhatsApp", ar: "متابعة واتساب" },
    ],
    proofNote: { en: "Before/after results are placeholders until consented client assets are added.", fr: "Les resultats avant/apres restent provisoires jusqu'aux autorisations clients.", ar: "نتائج قبل/بعد مؤقتة حتى اضافة موافقات العملاء." },
    image: "/media/lifestyle-placeholder.svg",
  },
];

export const packages = [
  {
    id: "consultation",
    program: "lifestyle" as ProgramSlug,
    name: { en: "Free Consultation", fr: "Consultation gratuite", ar: "استشارة مجانية" },
    prices: { SAR: 0, TND: 0 },
    features: [
      { en: "Goal review", fr: "Analyse objectif", ar: "مراجعة الهدف" },
      { en: "Program fit recommendation", fr: "Recommandation programme", ar: "توصية البرنامج المناسب" },
      { en: "Next-step plan", fr: "Plan prochaine etape", ar: "خطة الخطوة التالية" },
    ],
  },
  {
    id: "single-session",
    program: "conditioning" as ProgramSlug,
    name: { en: "Single Session", fr: "Seance unique", ar: "حصة واحدة" },
    prices: { SAR: null, TND: null } as Record<Currency, number | null>,
    features: [
      { en: "Assessment-led session", fr: "Seance avec evaluation", ar: "حصة مبنية على تقييم" },
      { en: "Technique feedback", fr: "Feedback technique", ar: "ملاحظات تقنية" },
      { en: "Follow-up notes", fr: "Notes de suivi", ar: "ملاحظات متابعة" },
    ],
  },
  {
    id: "monthly",
    program: "lifestyle" as ProgramSlug,
    name: { en: "Monthly 1:1 Coaching", fr: "Coaching mensuel 1:1", ar: "تدريب شهري فردي" },
    prices: { SAR: null, TND: null } as Record<Currency, number | null>,
    features: [
      { en: "Training plan", fr: "Plan entrainement", ar: "خطة تدريب" },
      { en: "Nutrition guidance", fr: "Conseils nutrition", ar: "ارشاد غذائي" },
      { en: "Weekly check-ins", fr: "Check-ins hebdomadaires", ar: "متابعة اسبوعية" },
    ],
  },
  {
    id: "hyrox-12",
    program: "hyrox" as ProgramSlug,
    name: { en: "12-Week Hyrox Block", fr: "Bloc Hyrox 12 semaines", ar: "برنامج Hyrox لمدة 12 اسبوعا" },
    prices: { SAR: null, TND: null } as Record<Currency, number | null>,
    features: [
      { en: "Periodized block", fr: "Bloc periodise", ar: "كتلة تدريب دورية" },
      { en: "Simulation testing", fr: "Tests simulation", ar: "اختبارات محاكاة" },
      { en: "Station technique", fr: "Technique stations", ar: "تقنية المحطات" },
    ],
  },
];

export const results = [
  {
    id: "placeholder-01",
    category: "weight-loss" as ResultCategory,
    clientInitials: "S.K.",
    program: "Lifestyle Coaching",
    timeframe: { en: "Pending verified case study", fr: "Cas verifie en attente", ar: "حالة موثقة قيد الاضافة" },
    outcome: { en: "Structured placeholder. Replace only with consented result data.", fr: "Placeholder structure. Remplacer uniquement par donnees consenties.", ar: "نموذج مؤقت. يستبدل فقط ببيانات موافق عليها." },
    quote: { en: "Client testimonial pending written permission.", fr: "Temoignage client en attente d'autorisation.", ar: "شهادة العميل قيد الموافقة الكتابية." },
    consentToPublish: false,
    featured: true,
  },
  {
    id: "placeholder-02",
    category: "performance" as ResultCategory,
    clientInitials: "Y.B.",
    program: "Hyrox Preparation",
    timeframe: { en: "Pending verified benchmark", fr: "Benchmark verifie en attente", ar: "مؤشر موثق قيد الاضافة" },
    outcome: { en: "Performance case study slot reserved for verified split-time data.", fr: "Emplacement reserve aux donnees de split-time verifiees.", ar: "مكان مخصص لبيانات ازمنة جزئية موثقة." },
    quote: { en: "Video testimonial support planned.", fr: "Temoignage video prevu.", ar: "دعم شهادة فيديو مخطط." },
    consentToPublish: false,
    featured: true,
  },
  {
    id: "placeholder-03",
    category: "muscle-gain" as ResultCategory,
    clientInitials: "F.A.",
    program: "Monthly 1:1 Coaching",
    timeframe: { en: "Pending client consent", fr: "Consentement client en attente", ar: "موافقة العميل قيد الانتظار" },
    outcome: { en: "Body recomposition case study placeholder.", fr: "Placeholder etude recomposition corporelle.", ar: "نموذج مؤقت لتحسين تركيب الجسم." },
    quote: { en: "Quote withheld until approved.", fr: "Citation non publiee avant approbation.", ar: "الاقتباس غير منشور حتى الموافقة." },
    consentToPublish: false,
    featured: true,
  },
];

export const gallery = [
  { category: "Coaching", src: "/media/coaching-placeholder.svg", alt: { en: "Coaching photography placeholder", fr: "Placeholder photographie coaching", ar: "صورة مؤقتة للتدريب" } },
  { category: "Competing", src: "/media/hyrox-placeholder.svg", alt: { en: "Hyrox station photography placeholder", fr: "Placeholder station Hyrox", ar: "صورة مؤقتة لمحطة Hyrox" } },
  { category: "Classes", src: "/media/lesmills-placeholder.svg", alt: { en: "Group class photography placeholder", fr: "Placeholder cours collectif", ar: "صورة مؤقتة لحصة جماعية" } },
  { category: "Portraits", src: "/media/portrait-placeholder.svg", alt: { en: "Khayri portrait placeholder", fr: "Placeholder portrait Khayri", ar: "صورة مؤقتة لخيري" } },
];

export const methodology = [
  { step: "01", title: { en: "Assess", fr: "Evaluer", ar: "تقييم" }, body: { en: "Movement, goals, schedule, training history, and constraints.", fr: "Mouvement, objectifs, planning, historique et contraintes.", ar: "الحركة، الاهداف، الجدول، التاريخ التدريبي والقيود." } },
  { step: "02", title: { en: "Plan", fr: "Planifier", ar: "تخطيط" }, body: { en: "Build the block around adaptation, not motivation alone.", fr: "Construire le bloc autour de l'adaptation, pas seulement motivation.", ar: "بناء البرنامج حول التكيف وليس الحماس فقط." } },
  { step: "03", title: { en: "Execute", fr: "Executer", ar: "تنفيذ" }, body: { en: "Coach technique, load, pacing, and session intent.", fr: "Encadrer technique, charge, rythme et intention.", ar: "تدريب التقنية، الحمل، الايقاع وهدف الحصة." } },
  { step: "04", title: { en: "Track", fr: "Suivre", ar: "تتبع" }, body: { en: "Record outputs, feedback, adherence, and recovery.", fr: "Noter resultats, feedback, adherence et recuperation.", ar: "تسجيل النتائج، الملاحظات، الالتزام والاستشفاء." } },
  { step: "05", title: { en: "Adapt", fr: "Adapter", ar: "تعديل" }, body: { en: "Adjust based on evidence from the athlete in front of us.", fr: "Adapter selon les preuves de l'athlete reel.", ar: "التعديل بناء على دليل من الرياضي نفسه." } },
];

export const legalPages = {
  privacy: {
    title: { en: "Privacy Policy", fr: "Politique de confidentialite", ar: "سياسة الخصوصية" },
    body: { en: "Draft for professional legal review. The platform collects lead and booking details needed to respond, schedule coaching, and process payment through hosted providers. It does not store card data or private health records.", fr: "Brouillon a valider juridiquement. La plateforme collecte les informations necessaires au contact, a la reservation et au paiement via prestataires heberges. Elle ne stocke pas les cartes ni dossiers sante prives.", ar: "مسودة تحتاج مراجعة قانونية. تجمع المنصة بيانات التواصل والحجز اللازمة للرد وجدولة التدريب ومعالجة الدفع عبر مزودين مستضافين. لا تخزن بيانات البطاقات او سجلات صحية خاصة." },
  },
  terms: {
    title: { en: "Terms of Service", fr: "Conditions d'utilisation", ar: "شروط الخدمة" },
    body: { en: "Draft for legal review. Coaching is educational and performance-oriented. Clients remain responsible for medical clearance and safe participation.", fr: "Brouillon pour revue juridique. Le coaching est educatif et oriente performance. Les clients restent responsables de leur aptitude medicale et participation sure.", ar: "مسودة للمراجعة القانونية. التدريب تعليمي وموجه للاداء. يبقى العميل مسؤولا عن الملاءمة الطبية والمشاركة الامنة." },
  },
  refund: {
    title: { en: "Refund and Cancellation Policy", fr: "Politique remboursement et annulation", ar: "سياسة الاسترداد والالغاء" },
    body: { en: "Draft for business/legal review. Final cancellation windows, refund eligibility, and manual-transfer handling must be approved before production checkout is enabled.", fr: "Brouillon pour revue business/juridique. Les delais d'annulation, conditions remboursement et virements manuels doivent etre approuves avant paiement production.", ar: "مسودة للمراجعة التجارية والقانونية. يجب اعتماد مواعيد الالغاء، شروط الاسترداد، والتعامل مع التحويل اليدوي قبل تفعيل الدفع الحقيقي." },
  },
};

export const seoKeywords: Record<Locale, string[]> = {
  en: ["Hyrox coach Saudi Arabia", "personal trainer Riyadh", "online fitness coach", "physical preparation coach"],
  fr: ["coach sportif Tunisie", "preparation physique", "coach Hyrox", "coaching en ligne"],
  ar: ["مدرب شخصي الرياض", "مدرب لياقة السعودية", "تحضير Hyrox", "مدرب اونلاين"],
};
