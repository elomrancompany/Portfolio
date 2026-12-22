import type {
  Locale,
  ProjectItem,
  ProjectMediaItem,
  ProjectScopeItem,
  ProjectUpdateItem,
  ServiceItem,
  SiteSettings,
} from "./types";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  id: "default",
  company_name_ar: "شركة العمران للمقاولات العامة",
  company_name_en: "EL OMRAN General Contracting",
  tagline_ar: "نبني اليوم لمستقبل مستدام",
  tagline_en: "Building Quality. Delivering Excellence.",
  established: "2025",
  phone: "011 53895074",
  phone_formatted: "+20 11 5389 5074",
  whatsapp: "201153895074",
  email: "elomrancompanyegy@gmail.com",
  website: "www.elomraneg.com",
  address_ar: "القاهرة، مصر",
  address_en: "Cairo, Egypt",
  facebook_url: "https://web.facebook.com/profile.php?id=61589768965958",
  instagram_url: "https://www.instagram.com/elomranegy/",
  about_summary_ar:
    "تأسست شركة العمران للمقاولات العامة عام 2025 كشركة متخصصة في تنفيذ الأعمال الإنشائية والمدنية والتشطيبات المتكاملة، بخبرة ميدانية ومهندسين متخصصين في المشروعات السكنية والتجارية والقومية في مصر.",
  about_summary_en:
    "Founded in 2025, EL OMRAN General Contracting delivers specialized civil engineering, structural concrete, infrastructure, and finishing works across strategic residential, commercial, and national projects in Egypt.",
};

// Backwards-compatible SITE export for existing components
export const SITE = {
  name: DEFAULT_SITE_SETTINGS.company_name_ar,
  nameEn: DEFAULT_SITE_SETTINGS.company_name_en,
  established: DEFAULT_SITE_SETTINGS.established,
  phone: DEFAULT_SITE_SETTINGS.phone,
  phoneFormatted: DEFAULT_SITE_SETTINGS.phone_formatted,
  email: DEFAULT_SITE_SETTINGS.email,
  website: DEFAULT_SITE_SETTINGS.website,
  address: DEFAULT_SITE_SETTINGS.address_ar,
  whatsapp: DEFAULT_SITE_SETTINGS.whatsapp,
  location: DEFAULT_SITE_SETTINGS.address_en,
  facebook: DEFAULT_SITE_SETTINGS.facebook_url,
  instagram: DEFAULT_SITE_SETTINGS.instagram_url,
};

/**
 * Qualitative verified pillars (Task 18: no unverified statistics/percentages)
 */
export const QUALITATIVE_PILLARS = [
  {
    key: "civil-execution",
    icon: "building",
    title_ar: "تنفيذ متكامل للإنشاءات",
    title_en: "Integrated Civil Execution",
    sub_ar: "من الحفر والأساسات حتى التشطيبات النهائية",
    sub_en: "From excavation & foundations to final finishing",
    badge_ar: "نطاق شامل",
    badge_en: "Full Scope",
  },
  {
    key: "quality-control",
    icon: "layers",
    title_ar: "ضبط الجودة الهندسية",
    title_en: "Engineering QA/QC",
    sub_ar: "استلامات هندسية ومطابقة للرسومات المعتمدة",
    sub_en: "Technical inspections aligned with approved drawings",
    badge_ar: "مواصفات قياسية",
    badge_en: "Spec Compliant",
  },
  {
    key: "hse-standard",
    icon: "check",
    title_ar: "السلامة والصحة المهنية HSE",
    title_en: "HSE Safety Commitment",
    sub_ar: "تطبيق معايير السلامة الميدانية بكافة المواقع",
    sub_en: "Active site safety compliance across all operations",
    badge_ar: "معايير HSE",
    badge_en: "HSE Certified",
  },
  {
    key: "trusted-partners",
    icon: "handshake",
    title_ar: "شراكات الفئة الأولى",
    title_en: "Class A Partnerships",
    sub_ar: "تعاون ميداني مع كبرى شركات المقاولات والتطوير",
    sub_en: "Field collaboration with leading contractors & developers",
    badge_ar: "شركاء ثقة",
    badge_en: "Trusted Partner",
  },
];

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: "svc-01",
    code: "01",
    slug: "excavation-demolition",
    name_ar: "أعمال الحفر والهدم",
    name_en: "Excavation & Demolition Works",
    short_desc_ar:
      "أعمال الحفر وتسوية الأراضي والتكسير والهدم وإزالة المخلفات وتجهيز المواقع للإنشاء.",
    short_desc_en:
      "Site excavation, grading, structural demolition, debris haulage, and foundation preparation.",
    full_desc_ar:
      "تنفذ شركة العمران للمقاولات العامة كافة أعمال الحفر والهدم وتجهيز المواقع للمشروعات السكنية والتجارية والصناعية بدقة مساحية كاملة والتزام صارم بمعايير الأمان وحماية المنشآت المجاورة.",
    full_desc_en:
      "EL OMRAN General Contracting executes comprehensive excavation, demolition, and site-preparation works for residential, commercial, and civil projects with precision surveying and strict site safety compliance.",
    scope_items_ar: [
      "أعمال الحفر وتسوية الأراضي",
      "أعمال التكسير والهدم",
      "إزالة ونقل المخلفات",
      "تجهيز المواقع لأعمال الإنشاء",
      "أعمال الحفر للأساسات",
    ],
    scope_items_en: [
      "Excavation and land grading works",
      "Controlled breaking and demolition works",
      "Debris removal and authorized haulage",
      "Site preparation for construction works",
      "Foundation trench and pit excavation",
    ],
    image_url: "/images/projects/deep-foundation-rebar.jpg",
    gallery_urls: [
      "/images/projects/deep-foundation-rebar.jpg",
      "/images/projects/construction-site.jpg",
      "/images/projects/footing-formwork.jpg",
    ],
    related_slugs: ["reinforced-concrete", "formwork-carpentry", "waterproofing-works"],
    seo_title_ar: "أعمال الحفر والهدم وتجهيز المواقع | شركة العمران للمقاولات العامة",
    seo_title_en: "Excavation & Demolition Works | EL OMRAN General Contracting",
    seo_desc_ar:
      "خدمات الحفر وتسوية الأراضي، التكسير والهدم، نقل المخلفات، وتجهيز المواقع وحفر الأساسات من شركة العمران للمقاولات العامة في مصر.",
    seo_desc_en:
      "Professional excavation, demolition, debris removal, site preparation, and foundation excavation services in Egypt by EL OMRAN General Contracting.",
    sort_order: 1,
    is_active: true,
  },
  {
    id: "svc-02",
    code: "02",
    slug: "masonry-works",
    name_ar: "أعمال المباني والطوب",
    name_en: "Masonry Works",
    short_desc_ar:
      "تنفيذ مباني الطوب الأحمر والأسمنتي والتقسيمات الداخلية والخارجية طبقاً للرسومات الهندسية.",
    short_desc_en:
      "Red brick and cement block masonry, interior partitions, exterior walls, and material supply.",
    full_desc_ar:
      "نوفر فرقاً متخصصة لتنفيذ أعمال المباني بالطوب الأحمر والأسمنتي والبلوك وفق المناسيب والرسومات التنفيذية المعتمدة مع ضبط الاستقامة والوزنات الرأسية والأفقية وتوفير كافة الخامات طبقاً لنطاق التعاقد.",
    full_desc_en:
      "Our skilled masonry crews execute red brick and concrete block walls, interior partitions, and exterior envelopes strictly according to architectural and structural shop drawings with full alignment and plumb verification.",
    scope_items_ar: [
      "أعمال مباني الطوب الأحمر",
      "أعمال مباني الطوب الأسمنتي",
      "أعمال التقسيمات الداخلية",
      "أعمال المباني الخارجية",
      "توريد وتركيب الطوب",
      "تنفيذ المباني طبقًا للرسومات الهندسية",
    ],
    scope_items_en: [
      "Red clay brick masonry works",
      "Cement block masonry works",
      "Interior partition wall construction",
      "Exterior facade and perimeter masonry",
      "Brick supply and installation",
      "Execution strictly per engineering drawings",
    ],
    image_url: "/images/projects/structural-crane-frame.jpg",
    gallery_urls: [
      "/images/projects/structural-crane-frame.jpg",
      "/images/projects/construction-site.jpg",
    ],
    related_slugs: ["plastering-works", "painting-finishing", "reinforced-concrete"],
    seo_title_ar: "أعمال المباني والطوب الأحمر والأسمنتي | شركة العمران للمقاولات",
    seo_title_en: "Masonry & Brickwork Services | EL OMRAN General Contracting",
    seo_desc_ar:
      "أعمال مباني الطوب الأحمر والأسمنتي، التقسيمات الداخلية والمباني الخارجية وتوريد الطوب طبقاً للرسومات الهندسية في مصر.",
    seo_desc_en:
      "Red brick & cement block masonry, internal partitions, external walls, and supply & installation per engineering drawings in Egypt.",
    sort_order: 2,
    is_active: true,
  },
  {
    id: "svc-03",
    code: "03",
    slug: "plastering-works",
    name_ar: "أعمال المحارة",
    name_en: "Plastering Works",
    short_desc_ar:
      "المحارة الداخلية والخارجية وتجهيز الأسطح وتنفيذ البؤج والأوتار ومعالجة واستلام الأسطح.",
    short_desc_en:
      "Interior and exterior plastering, surface preparation, screed dots/guides, curing, and handover.",
    full_desc_ar:
      "نقدم أعمال المحارة الهندسية المتكاملة للواجهات الداخلية والخارجية بدءاً من الطرطشة التحضيرية وتنفيذ البؤج والأوتار لضبط الاستواء والزوايا القائمة، وصولاً إلى المعالجة بالمياه والاستلام الهندسي الكامل.",
    full_desc_en:
      "We deliver precision interior and exterior plastering services from spatter-dash priming and screed leveling dots/guides to final troweling, water curing, and engineering handover.",
    scope_items_ar: [
      "أعمال المحارة الداخلية",
      "أعمال المحارة الخارجية",
      "تجهيز الأسطح قبل المحارة",
      "تنفيذ البؤج والأوتار",
      "معالجة واستلام الأسطح",
      "توريد الخامات وتنفيذ الأعمال",
    ],
    scope_items_en: [
      "Interior wall & ceiling plastering",
      "Exterior facade plastering",
      "Pre-plastering surface preparation & priming",
      "Leveling dots and guide strips (Boag & Awtar)",
      "Surface curing and QA inspection",
      "Full material supply and execution",
    ],
    image_url: "/images/projects/construction-site.jpg",
    gallery_urls: [
      "/images/projects/construction-site.jpg",
      "/images/projects/structural-crane-frame.jpg",
    ],
    related_slugs: ["masonry-works", "painting-finishing", "waterproofing-works"],
    seo_title_ar: "أعمال المحارة الداخلية والخارجية | شركة العمران للمقاولات العامة",
    seo_title_en: "Plastering Works & Surface Finishing | EL OMRAN General Contracting",
    seo_desc_ar:
      "تنفيذ أعمال المحارة الداخلية والخارجية، البؤج والأوتار، تجهيز ومعالجة الأسطح وتوريد الخامات بأعلى دقة هندسية.",
    seo_desc_en:
      "Interior & exterior plastering, surface preparation, leveling guides, curing, and full material supply across Egypt.",
    sort_order: 3,
    is_active: true,
  },
  {
    id: "svc-04",
    code: "04",
    slug: "painting-finishing",
    name_ar: "أعمال النقاشة والدهانات",
    name_en: "Painting & Finishing Works",
    short_desc_ar:
      "المعجون والتجليخ وأعمال التأسيس والبطانة والدهانات الداخلية والخارجية والتشطيبات النهائية.",
    short_desc_en:
      "Puttying, sanding, priming coats, interior & exterior painting, and final decorative finishing.",
    full_desc_ar:
      "نتولى تنفيذ كافة مراحل النقاشة والدهانات عالية الجودة للمباني السكنية والإدارية والتجارية بدءاً من تجهيز وتجليخ الحوائط وسكاكين المعجون، ثم التأسيس والبطانة، وانتهاءً بأوجه التشطيب النهائية المعتمدة.",
    full_desc_en:
      "Our painting teams deliver durable interior and exterior finishing works including wall sanding, multi-coat puttying, sealer/primer application, and final topcoat systems approved to project specifications.",
    scope_items_ar: [
      "أعمال المعجون",
      "تجهيز وتجليخ الأسطح",
      "أعمال التأسيس والبطانة",
      "الدهانات الداخلية",
      "الدهانات الخارجية",
      "تنفيذ الدهانات النهائية والتشطيبات",
    ],
    scope_items_en: [
      "Multi-coat wall puttying",
      "Surface preparation and mechanical/hand sanding",
      "Sealer, primer, and undercoat application",
      "Interior architectural painting",
      "Weather-resistant exterior facade painting",
      "Final finishing coats and touch-ups",
    ],
    image_url: "/images/projects/structural-crane-frame.jpg",
    gallery_urls: [
      "/images/projects/structural-crane-frame.jpg",
      "/images/projects/footing-formwork.jpg",
    ],
    related_slugs: ["plastering-works", "masonry-works", "waterproofing-works"],
    seo_title_ar: "أعمال النقاشة والدهانات والتشطيبات | شركة العمران للمقاولات العامة",
    seo_title_en: "Painting & Finishing Works | EL OMRAN General Contracting",
    seo_desc_ar:
      "خدمات النقاشة والدهانات الداخلية والخارجية، المعجون والتجليخ والتأسيس والتشطيبات النهائية للمشروعات في مصر.",
    seo_desc_en:
      "Interior and exterior painting, puttying, sanding, priming, and final finishing works by EL OMRAN General Contracting.",
    sort_order: 4,
    is_active: true,
  },
  {
    id: "svc-05",
    code: "05",
    slug: "reinforced-concrete",
    name_ar: "أعمال الخرسانة المسلحة",
    name_en: "Reinforced Concrete Works",
    short_desc_ar:
      "تنفيذ العناصر الخرسانية والقواعد والأساسات والأعمدة والكمرات والأسقف وصب ومعالجة الخرسانة.",
    short_desc_en:
      "Execution of structural concrete elements: foundations, columns, beams, slabs, casting & curing.",
    full_desc_ar:
      "تعد أعمال الخرسانة المسلحة الركيزة الأساسية لخبرتنا الميدانية؛ حيث ننفذ القواعد والأساسات والأعمدة والكمرات والبلاطات وفق الكود المصري والمواصفات القياسية مع اختبارات الجهد والهبوط والمعالجة الدورية.",
    full_desc_en:
      "Reinforced concrete works are at the core of our field expertise—executing footings, foundations, columns, beams, and slabs under strict QA/QC, slump/cube testing, and controlled curing protocols.",
    scope_items_ar: [
      "تنفيذ العناصر الخرسانية",
      "أعمال القواعد والأساسات",
      "أعمال الأعمدة والكمرات",
      "أعمال البلاطات والأسقف",
      "أعمال صب ومعالجة الخرسانة",
    ],
    scope_items_en: [
      "Execution of structural concrete elements",
      "Footings and foundation concrete works",
      "Columns and beams casting",
      "Slabs and roof structural decks",
      "Concrete pouring, vibration, and curing",
    ],
    image_url: "/images/projects/night-dual-pumps.jpg",
    gallery_urls: [
      "/images/projects/night-dual-pumps.jpg",
      "/images/projects/night-slab-pump.jpg",
      "/images/projects/concrete-night.png",
    ],
    related_slugs: ["steel-reinforcement", "formwork-carpentry", "excavation-demolition"],
    seo_title_ar: "أعمال الخرسانة المسلحة والأساسات | شركة العمران للمقاولات العامة",
    seo_title_en: "Reinforced Concrete Works | EL OMRAN General Contracting",
    seo_desc_ar:
      "تنفيذ القواعد والأساسات، الأعمدة والكمرات، البلاطات والأسقف وصب ومعالجة الخرسانة المسلحة وفق أعلى المعايير الهندسية.",
    seo_desc_en:
      "Foundations, columns, beams, slabs, and concrete pouring & curing services in Egypt by EL OMRAN General Contracting.",
    sort_order: 5,
    is_active: true,
  },
  {
    id: "svc-06",
    code: "06",
    slug: "steel-reinforcement",
    name_ar: "أعمال حديد التسليح",
    name_en: "Steel Reinforcement Works",
    short_desc_ar:
      "توريد حديد التسليح حسب نطاق التعاقد، التقطيع والثني، التركيب والتربيط والمراجعة والاستلام.",
    short_desc_en:
      "Rebar supply (per contract scope), cutting & bending, fixing & tying, and engineering inspection.",
    full_desc_ar:
      "تتولى أطقم الحدادة المسلحة لدينا أعمال تفريد الحديد والتقطيع والثني والتركيب والتربيط وفق اللوحات الإنشائية وجداول التسليح المعتمدة، مع تأمين الغطاء الخرساني ومراجعة الاستشاري قبل كل صبة.",
    full_desc_en:
      "Our reinforcement teams handle bar bending schedules, cutting, bending, placement, and tying strictly per structural drawings, maintaining exact concrete cover and consultant sign-off prior to casting.",
    scope_items_ar: [
      "توريد حديد التسليح حسب نطاق التعاقد",
      "أعمال التقطيع والثني",
      "أعمال التركيب والتربيط",
      "تنفيذ التسليح طبقًا للرسومات الهندسية",
      "مراجعة واستلام حديد التسليح",
    ],
    scope_items_en: [
      "Steel reinforcement supply per contract scope",
      "Precision rebar cutting and bending",
      "Rebar installation, spacing, and tying",
      "Execution strictly per structural drawings",
      "Pre-pour rebar QA inspection and handover",
    ],
    image_url: "/images/projects/night-slab-pump.jpg",
    gallery_urls: [
      "/images/projects/night-slab-pump.jpg",
      "/images/projects/deep-foundation-rebar.jpg",
      "/images/projects/structural-crane-frame.jpg",
    ],
    related_slugs: ["formwork-carpentry", "reinforced-concrete", "excavation-demolition"],
    seo_title_ar: "أعمال حديد التسليح والحدادة المسلحة | شركة العمران للمقاولات",
    seo_title_en: "Steel Reinforcement Works | EL OMRAN General Contracting",
    seo_desc_ar:
      "توريد وتقطيع وثني وتركيب وتربيط حديد التسليح طبقاً للرسومات الإنشائية والمراجعة الهندسية من شركة العمران للمقاولات.",
    seo_desc_en:
      "Rebar supply, cutting, bending, fixing, tying, and engineering inspection according to structural drawings in Egypt.",
    sort_order: 6,
    is_active: true,
  },
  {
    id: "svc-07",
    code: "07",
    slug: "formwork-carpentry",
    name_ar: "أعمال الشدات والنجارة",
    name_en: "Formwork & Carpentry Works",
    short_desc_ar:
      "شدات القواعد والأعمدة والكمرات والأسقف وأعمال الفك وإعادة الاستخدام والمراجعة قبل الصب.",
    short_desc_en:
      "Formwork for foundations, columns, beams & slabs, stripping/reuse, and pre-pour alignment checks.",
    full_desc_ar:
      "ننفذ كافة أعمال النجارة المسلحة والشدات الخشبية والمعدنية للقواعد والأعمدة والكمرات والأسقف بأعلى دقة في التثبيت والتقوية ومنع التسريب، مع المراجعة الشاملة للوزنات والأبعاد قبل الصب.",
    full_desc_en:
      "We fabricate and erect timber and modular formwork systems for foundations, columns, beams, and slabs with rigid shoring, tight joints, and thorough dimensional/plumb verification before casting.",
    scope_items_ar: [
      "أعمال شدات القواعد",
      "أعمال شدات الأعمدة",
      "أعمال شدات الكمرات",
      "أعمال شدات الأسقف",
      "أعمال الفك وإعادة الاستخدام حسب متطلبات التنفيذ",
      "مراجعة واستلام الشدات قبل الصب",
    ],
    scope_items_en: [
      "Foundation and footing formwork",
      "Column formwork and vertical shoring",
      "Beam soffit and side formwork",
      "Slab decking and falsework shoring",
      "Controlled stripping and formwork reuse",
      "Pre-casting formwork inspection and sign-off",
    ],
    image_url: "/images/projects/footing-formwork.jpg",
    gallery_urls: [
      "/images/projects/footing-formwork.jpg",
      "/images/projects/structural-crane-frame.jpg",
    ],
    related_slugs: ["steel-reinforcement", "reinforced-concrete", "excavation-demolition"],
    seo_title_ar: "أعمال الشدات والنجارة المسلحة | شركة العمران للمقاولات العامة",
    seo_title_en: "Formwork & Carpentry Works | EL OMRAN General Contracting",
    seo_desc_ar:
      "تنفيذ شدات القواعد والأعمدة والكمرات والأسقف وفك الشدات والمراجعة الهندسية قبل الصب في مشروعات مصر.",
    seo_desc_en:
      "Professional structural formwork & carpentry for foundations, columns, beams, and slabs with pre-pour inspection.",
    sort_order: 7,
    is_active: true,
  },
  {
    id: "svc-08",
    code: "08",
    slug: "waterproofing-works",
    name_ar: "أعمال العزل المائي",
    name_en: "Waterproofing Works",
    short_desc_ar:
      "عزل الأساسات والحمامات والمناطق الرطبة والأسطح والخزانات وتنفيذ اختبارات العزل القياسية.",
    short_desc_en:
      "Waterproofing for foundations, wet areas, roofs & tanks including surface prep and flood testing.",
    full_desc_ar:
      "نوفر حلول العزل المائي والحراري المعتمدة لحماية العناصر الخرسانية والمنشآت من الرطوبة والتسربات، بدءاً من تجهيز ومعالجة الأسطح، مروراً بتطبيق لفائف البيتومين أو الدهانات الأسمنتية والإيبوكسية، وانتهاءً باختبارات الغمر المعتمدة.",
    full_desc_en:
      "We apply certified waterproofing systems to protect substructures, wet areas, roofs, and water tanks against moisture ingress—including substrate prep, membrane/cementitious application, and standardized flood testing.",
    scope_items_ar: [
      "عزل الأساسات",
      "عزل الحمامات والمناطق الرطبة",
      "عزل الأسطح",
      "عزل الخزانات حسب نطاق المشروع",
      "تجهيز الأسطح وتنفيذ أنظمة العزل",
      "اختبارات العزل طبقًا للمواصفات",
    ],
    scope_items_en: [
      "Substructure and foundation waterproofing",
      "Bathrooms and wet-area waterproofing",
      "Roof waterproofing systems",
      "Water tank waterproofing (per project scope)",
      "Surface preparation and membrane installation",
      "Standardized water-flood & leak testing",
    ],
    image_url: "/images/projects/deep-foundation-rebar.jpg",
    gallery_urls: [
      "/images/projects/deep-foundation-rebar.jpg",
      "/images/projects/pipe-crane.jpg",
    ],
    related_slugs: ["reinforced-concrete", "plastering-works", "excavation-demolition"],
    seo_title_ar: "أعمال العزل المائي للأساسات والأسطح والحمامات | شركة العمران",
    seo_title_en: "Waterproofing Works | EL OMRAN General Contracting",
    seo_desc_ar:
      "تنفيذ أعمال العزل المائي للأساسات، الحمامات، الأسطح والخزانات مع تجهيز الأسطح واختبارات العزل طبقاً للمواصفات.",
    seo_desc_en:
      "Certified waterproofing for foundations, bathrooms, roofs, and tanks with surface preparation and compliance testing.",
    sort_order: 8,
    is_active: true,
  },
  // Existing complementary services preserved cleanly
  {
    id: "svc-09",
    code: "09",
    slug: "general-contracting",
    name_ar: "المقاولات العامة والأعمال المدنية",
    name_en: "General Contracting & Civil Works",
    short_desc_ar:
      "تنفيذ الأعمال الإنشائية والمقاولات المتكاملة للمباني السكنية والتجارية والخدمية بأعلى المعايير.",
    short_desc_en:
      "Turnkey civil and structural contracting for residential, commercial, and service facilities.",
    full_desc_ar:
      "تقدم شركة العمران حزمة متكاملة للمقاولات العامة والأعمال المدنية بالتنسيق الكامل بين كافة التخصصات الهندسية، من التخطيط والجدولة حتى التسليم النهائي للمشاريع السكنية والتجارية والسياحية.",
    full_desc_en:
      "EL OMRAN provides integrated general contracting and civil engineering execution across residential, commercial, and hospitality developments with coordinated site management.",
    scope_items_ar: [
      "إدارة وتنفيذ الأعمال المدنية المتكاملة",
      "الأعمال الإنشائية للمباني السكنية والتجارية",
      "تنسيق الأعمال الميدانية والاستلامات الاستشارية",
      "تسليم المشروعات وفق الجداول الزمنية المعتمدة",
    ],
    scope_items_en: [
      "Integrated civil works management & execution",
      "Structural works for residential & commercial buildings",
      "Site coordination and consultant inspections",
      "Scheduled milestone handover",
    ],
    image_url: "/images/projects/structural-crane-frame.jpg",
    gallery_urls: [
      "/images/projects/structural-crane-frame.jpg",
      "/images/projects/night-dual-pumps.jpg",
    ],
    related_slugs: ["reinforced-concrete", "excavation-demolition", "masonry-works"],
    seo_title_ar: "المقاولات العامة والأعمال المدنية | شركة العمران للمقاولات العامة",
    seo_title_en: "General Contracting & Civil Works | EL OMRAN",
    seo_desc_ar:
      "شركة العمران للمقاولات العامة والأعمال المدنية للمشروعات السكنية والتجارية والسياحية في مصر.",
    seo_desc_en:
      "General contracting and civil works solutions across residential and commercial projects in Egypt.",
    sort_order: 9,
    is_active: true,
  },
  {
    id: "svc-10",
    code: "10",
    slug: "water-electrical-stations",
    name_ar: "محطات رفع المياه والكهرباء",
    name_en: "Water & Electrical Stations",
    short_desc_ar:
      "إنشاء محطات رفع المياه والمنشآت الكهربائية المتخصصة وشبكات التغذية بأحدث التقنيات الميدانية.",
    short_desc_en:
      "Civil & structural construction of water pumping stations and electrical utility facilities.",
    full_desc_ar:
      "خبرة عملية متخصصة في تنفيذ القواعد والأحواض والمنشآت المدنية لمحطات رفع المياه ومنشآت الكهرباء في المشروعات القومية والبنية التحتية الكبرى.",
    full_desc_en:
      "Specialized civil execution for water pumping stations, sumps, equipment foundations, and electrical utility buildings within major national infrastructure developments.",
    scope_items_ar: [
      "الأعمال المدنية والخرسانية لمحطات الرفع",
      "قواعد المعدات والمنشآت الكهربائية",
      "تنفيذ أحواض التجميع وغرف التحكم",
    ],
    scope_items_en: [
      "Civil & concrete structures for pumping stations",
      "Equipment foundations & electrical utility buildings",
      "Collection sumps and control rooms",
    ],
    image_url: "/images/projects/concrete-night.png",
    gallery_urls: [
      "/images/projects/concrete-night.png",
      "/images/projects/night-dual-pumps.jpg",
    ],
    related_slugs: ["water-sewage-networks", "reinforced-concrete", "waterproofing-works"],
    seo_title_ar: "محطات رفع المياه والكهرباء | شركة العمران للمقاولات العامة",
    seo_title_en: "Water & Electrical Stations | EL OMRAN General Contracting",
    seo_desc_ar:
      "إنشاء المنشآت المدنية لمحطات رفع المياه والمرافق الكهربائية بأعلى معايير الدقة والجودة.",
    seo_desc_en:
      "Civil construction for water pumping stations and electrical utility facilities in Egypt.",
    sort_order: 10,
    is_active: true,
  },
  {
    id: "svc-11",
    code: "11",
    slug: "water-sewage-networks",
    name_ar: "شبكات المياه والصرف الصحي",
    name_en: "Water & Sewage Networks",
    short_desc_ar:
      "تخطيط وتمديد خطوط وشبكات المياه الرئيسية والصرف الصحي للمجمعات السكنية والزراعية.",
    short_desc_en:
      "Installation and civil works for main water supply and sewage infrastructure networks.",
    full_desc_ar:
      "ننفذ أعمال الحفر والتمديد وغرف التفتيش واختبارات الضغط لشبكات المياه الرئيسية والصرف الصحي بما يخدم التجمعات العمرانية والمشروعات الزراعية الكبرى.",
    full_desc_en:
      "Execution of trenching, pipe laying, manholes, and pressure testing for potable water and sewage networks serving urban communities and agricultural developments.",
    scope_items_ar: [
      "حفر وتجهيز مسارات الخطوط الرئيسية",
      "تمديد شبكات المياه والصرف الصحي",
      "إنشاء غرف المحابس والتفتيش والاختبارات",
    ],
    scope_items_en: [
      "Trenching and bedding for main utility lines",
      "Water supply & sewage pipeline installation",
      "Valve chambers, manholes, and pressure testing",
    ],
    image_url: "/images/projects/pipe-crane.jpg",
    gallery_urls: [
      "/images/projects/pipe-crane.jpg",
      "/images/projects/deep-foundation-rebar.jpg",
    ],
    related_slugs: ["excavation-demolition", "water-electrical-stations", "agricultural-reclamation"],
    seo_title_ar: "شبكات المياه والصرف الصحي | شركة العمران للمقاولات العامة",
    seo_title_en: "Water & Sewage Networks | EL OMRAN General Contracting",
    seo_desc_ar:
      "تمديد شبكات المياه الرئيسية والصرف الصحي وغرف التفتيش للمجمعات السكنية والزراعية.",
    seo_desc_en:
      "Potable water and sewage infrastructure network execution across residential and agricultural projects.",
    sort_order: 11,
    is_active: true,
  },
  {
    id: "svc-12",
    code: "12",
    slug: "agricultural-reclamation",
    name_ar: "مشروعات الاستصلاح الزراعي الكبرى",
    name_en: "Large-Scale Agricultural Reclamation",
    short_desc_ar:
      "أعمال التسوية وتجهيز التربة وقواعد الري والبنية التحتية لمشروعات الاستصلاح الزراعي القومية.",
    short_desc_en:
      "Site grading, irrigation foundations, and civil infrastructure for national reclamation projects.",
    full_desc_ar:
      "شاركنا في تنفيذ الأعمال المدنية وقواعد أنظمة الري المحوري والبنية التحتية الداعمة لمشروعات الاستصلاح الزراعي القومية بأعلى انضباط ميداني.",
    full_desc_en:
      "Field execution of civil works, pivot irrigation bases, and infrastructure channels supporting large-scale national agricultural reclamation developments.",
    scope_items_ar: [
      "تسوية الأراضي وتجهيز مسارات الشبكات",
      "تنفيذ القواعد الخرسانية لأنظمة الري",
      "الأعمال المدنية لقنوات ومحطات التغذية",
    ],
    scope_items_en: [
      "Land grading and infrastructure corridor prep",
      "Concrete bases for pivot irrigation systems",
      "Civil works for irrigation canals & supply stations",
    ],
    image_url: "/images/projects/footing-formwork.jpg",
    gallery_urls: [
      "/images/projects/footing-formwork.jpg",
      "/images/projects/construction-site.jpg",
    ],
    related_slugs: ["excavation-demolition", "reinforced-concrete", "water-electrical-stations"],
    seo_title_ar: "مشروعات الاستصلاح الزراعي الكبرى | شركة العمران للمقاولات العامة",
    seo_title_en: "Agricultural Reclamation Infrastructure | EL OMRAN",
    seo_desc_ar:
      "البنية التحتية المدنية وقواعد الري وشبكات التغذية لمشروعات الاستصلاح الزراعي القومية في مصر.",
    seo_desc_en:
      "Civil infrastructure, concrete irrigation bases, and utility networks for agricultural reclamation projects.",
    sort_order: 12,
    is_active: true,
  },
];

export const DEFAULT_ZOMRA_SCOPE: ProjectScopeItem[] = [
  {
    id: "zomra-scope-1",
    project_id: "zomra-east",
    title_ar: "أعمال الحفر",
    title_en: "Excavation Works",
    description_ar: "أعمال الحفر وتجهيز الموقع للأساسات طبقاً للمناسيب المعتمدة.",
    description_en: "Site excavation and grading prepared to approved elevation drawings.",
    status: "in_progress",
    confirmed_executed: false,
    is_visible: true,
    sort_order: 1,
  },
  {
    id: "zomra-scope-2",
    project_id: "zomra-east",
    title_ar: "أعمال الخرسانة المسلحة",
    title_en: "Reinforced Concrete Works",
    description_ar: "صب ومعالجة العناصر الخرسانية وفق نطاق التعاقد.",
    description_en: "Concrete pouring and curing of structural elements per contract scope.",
    status: "contracted_pending",
    confirmed_executed: false,
    is_visible: true,
    sort_order: 2,
  },
  {
    id: "zomra-scope-3",
    project_id: "zomra-east",
    title_ar: "أعمال حديد التسليح",
    title_en: "Steel Reinforcement Works",
    description_ar: "تجهيز وتربيط حديد التسليح طبقاً للرسومات الإنشائية.",
    description_en: "Rebar fabrication, placement, and tying per structural drawings.",
    status: "contracted_pending",
    confirmed_executed: false,
    is_visible: true,
    sort_order: 3,
  },
  {
    id: "zomra-scope-4",
    project_id: "zomra-east",
    title_ar: "أعمال الشدات والنجارة",
    title_en: "Formwork & Carpentry",
    description_ar: "تنفيذ الشدات المسلحة والمراجعة قبل الصب.",
    description_en: "Erection and pre-pour inspection of structural formwork.",
    status: "contracted_pending",
    confirmed_executed: false,
    is_visible: true,
    sort_order: 4,
  },
  {
    id: "zomra-scope-5",
    project_id: "zomra-east",
    title_ar: "أعمال المباني والطوب",
    title_en: "Masonry Works",
    description_ar: "مباني الطوب الأحمر والأسمنتي والتقسيمات طبقاً للرسومات.",
    description_en: "Red brick and cement block walls executed per architectural drawings.",
    status: "contracted_pending",
    confirmed_executed: false,
    is_visible: true,
    sort_order: 5,
  },
  {
    id: "zomra-scope-6",
    project_id: "zomra-east",
    title_ar: "أعمال المحارة",
    title_en: "Plastering Works",
    description_ar: "المحارة الداخلية والخارجية والبؤج والأوتار واستلام الأسطح.",
    description_en: "Interior and exterior plastering with screed guides and curing.",
    status: "contracted_pending",
    confirmed_executed: false,
    is_visible: true,
    sort_order: 6,
  },
  {
    id: "zomra-scope-7",
    project_id: "zomra-east",
    title_ar: "أعمال النقاشة والدهانات",
    title_en: "Painting Works",
    description_ar: "التجهيز والمعجون والتأسيس والدهانات النهائية.",
    description_en: "Surface prep, puttying, priming, and final paint systems.",
    status: "contracted_pending",
    confirmed_executed: false,
    is_visible: true,
    sort_order: 7,
  },
  {
    id: "zomra-scope-8",
    project_id: "zomra-east",
    title_ar: "أعمال العزل المائي",
    title_en: "Waterproofing Works",
    description_ar: "عزل الأساسات والمناطق الرطبة والأسطح طبقاً للمواصفات.",
    description_en: "Foundation, wet-area, and roof waterproofing with compliance testing.",
    status: "contracted_pending",
    confirmed_executed: false,
    is_visible: true,
    sort_order: 8,
  },
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: "zomra-east",
    slug: "zomra-east",
    name_ar: "مشروع زمرة إيست (Zomra East)",
    name_en: "Zomra East",
    sub_name_ar: "أعمال إنشائية ومدنية وتشطيبات متخصصة",
    sub_name_en: "Construction & Civil Works Package",
    location_ar: "القاهرة الجديدة، مصر",
    location_en: "New Cairo, Egypt",
    category_ar: "الأعمال الإنشائية والمدنية",
    category_en: "Construction & Civil Works",
    client_ar: "نطاق مقاولات شركة العمران",
    client_en: "EL OMRAN Contracted Package",
    contractor_ar: "شركة العمران للمقاولات العامة",
    contractor_en: "El Omran General Contracting",
    status: "in_progress",
    scope_summary_ar:
      "تتولى شركة العمران للمقاولات العامة تنفيذ حزمة الأعمال المدنية والإنشائية والتشطيبات المتعاقد عليها في مشروع Zomra East بالقاهرة الجديدة، وفق نطاق التعاقد الفعلي والمواصفات الهندسية المعتمدة وبإشراف ميداني متواصل.",
    scope_summary_en:
      "EL OMRAN General Contracting executes the contracted civil, structural concrete, and finishing work packages within the Zomra East project in New Cairo, Egypt, strictly following approved engineering drawings and site quality protocols.",
    image_url: "/images/projects/structural-crane-frame.jpg",
    featured: true,
    is_published: true,
    approval_note: "Pending final El Omran management confirmation per executed stage",
    seo_title_ar: "مشروع Zomra East القاهرة الجديدة | شركة العمران للمقاولات العامة",
    seo_title_en: "Zomra East Project New Cairo | EL OMRAN General Contracting",
    seo_desc_ar:
      "تفاصيل نطاق أعمال شركة العمران للمقاولات العامة في مشروع Zomra East بالقاهرة الجديدة، متابعة مراحل التنفيذ ومعرض الصور الميداني.",
    seo_desc_en:
      "Explore EL OMRAN General Contracting scope of work, live progress updates, and field gallery for the Zomra East project in New Cairo, Egypt.",
    sort_order: 1,
  },
  {
    id: "mustaqbal-masr",
    slug: "mustaqbal-masr",
    name_ar: "مشروع مستقبل مصر القومي",
    name_en: "Mustaqbal Masr National Project",
    sub_name_ar: "أعمال البنية التحتية الزراعية والشبكات والخرسانات",
    sub_name_en: "Agricultural Infrastructure, Networks & Concrete Works",
    location_ar: "محور الضبعة، مصر",
    location_en: "El Dabaa Axis, Egypt",
    category_ar: "البنية التحتية والمشروعات القومية",
    category_en: "National Infrastructure & Civil Works",
    client_ar: "شركة كونكورد للمقاولات والهندسة (مقاول رئيسي الفئة الأولى)",
    client_en: "Concord Engineering & Contracting (Class A Main Contractor)",
    contractor_ar: "شركة العمران للمقاولات العامة",
    contractor_en: "El Omran General Contracting",
    status: "completed",
    scope_summary_ar:
      "المشاركة في تنفيذ أعمال البنية التحتية الزراعية وقنوات الري والقواعد الإنشائية وقواعد الري المحوري ومحطات رفع المياه وشبكات التغذية ضمن نطاق التعاقد المعتمد.",
    scope_summary_en:
      "Executed contracted civil works including agricultural infrastructure, irrigation channels, structural foundations, pivot bases, and water pumping station civil packages.",
    image_url: "/images/projects/concrete-night.png",
    featured: false,
    is_published: true,
    approval_note: "Approved portfolio reference",
    seo_title_ar: "مشروع مستقبل مصر القومي | شركة العمران للمقاولات العامة",
    seo_title_en: "Mustaqbal Masr National Project | EL OMRAN General Contracting",
    seo_desc_ar:
      "نطاق أعمال شركة العمران للمقاولات العامة بمشروع مستقبل مصر القومي بالتعاون مع شركة كونكورد للمقاولات والهندسة.",
    seo_desc_en:
      "EL OMRAN General Contracting civil & concrete infrastructure works at Mustaqbal Masr National Project.",
    sort_order: 2,
  },
  {
    id: "commercial-mall",
    slug: "commercial-mall",
    name_ar: "مول تجاري متكامل (منطقة مطار شيراتون)",
    name_en: "Integrated Commercial Mall (Sheraton)",
    sub_name_ar: "أعمال إنشائية تجارية متكاملة",
    sub_name_en: "Commercial Structural & Civil Works",
    location_ar: "القاهرة، مصر",
    location_en: "Cairo, Egypt",
    category_ar: "المباني التجارية",
    category_en: "Commercial Buildings",
    client_ar: "شركة كونكورد للمقاولات والهندسة",
    client_en: "Concord Engineering & Contracting",
    contractor_ar: "شركة العمران للمقاولات العامة",
    contractor_en: "El Omran General Contracting",
    status: "in_progress",
    scope_summary_ar:
      "تنفيذ الأعمال الإنشائية والهيكل الخرساني والمباني وفق نطاق التعاقد والمواصفات القياسية للإنشاءات التجارية.",
    scope_summary_en:
      "Execution of structural concrete frame and civil works for a multi-story commercial mall according to approved specifications.",
    image_url: "/images/projects/night-dual-pumps.jpg",
    featured: false,
    is_published: true,
    approval_note: "Approved portfolio reference",
    seo_title_ar: "مول تجاري متكامل - شيراتون | شركة العمران للمقاولات العامة",
    seo_title_en: "Integrated Commercial Mall Sheraton | EL OMRAN General Contracting",
    seo_desc_ar:
      "الأعمال الإنشائية لمشروع مول تجاري متكامل بمنطقة شيراتون القاهرة تحت تنفيذ شركة العمران للمقاولات العامة.",
    seo_desc_en:
      "Commercial structural works executed in Sheraton, Cairo by EL OMRAN General Contracting.",
    sort_order: 3,
  },
  {
    id: "north-coast",
    slug: "north-coast",
    name_ar: "مشروع الساحل الشمالي",
    name_en: "North Coast Civil Works",
    sub_name_ar: "أعمال إنشائية ومدنية للقرى السياحية",
    sub_name_en: "Coastal Resort Structural & Civil Works",
    location_ar: "الساحل الشمالي، مصر",
    location_en: "North Coast, Egypt",
    category_ar: "المنتجعات والقرى السياحية",
    category_en: "Hospitality & Coastal Developments",
    client_ar: "مجموعة السعود جروب",
    client_en: "El Soadaa Group",
    contractor_ar: "شركة العمران للمقاولات العامة",
    contractor_en: "El Omran General Contracting",
    status: "in_progress",
    scope_summary_ar:
      "تنفيذ الهياكل الخرسانية والأعمال الإنشائية والمدنية للقرى السياحية بمواصفات هندسية مقاومة للبيئة الساحلية.",
    scope_summary_en:
      "Execution of reinforced concrete structures and civil works for coastal developments engineered for marine durability.",
    image_url: "/images/projects/pipe-crane.jpg",
    featured: false,
    is_published: true,
    approval_note: "Approved portfolio reference",
    seo_title_ar: "مشروع الساحل الشمالي | شركة العمران للمقاولات العامة",
    seo_title_en: "North Coast Civil Works | EL OMRAN General Contracting",
    seo_desc_ar:
      "أعمال إنشائية ومدنية في مشاريع الساحل الشمالي بالتعاون مع مجموعة السعود جروب.",
    seo_desc_en:
      "Structural and civil works in North Coast developments by EL OMRAN General Contracting.",
    sort_order: 4,
  },
];

export const DEFAULT_PROJECT_MEDIA: ProjectMediaItem[] = [
  {
    id: "media-zomra-1",
    project_id: "zomra-east",
    service_slug: "excavation-demolition",
    category: "site_preparation",
    media_type: "image",
    media_url: "/images/projects/construction-site.jpg",
    caption_ar: "أعمال التجهيز الميداني بموقع Zomra East — القاهرة الجديدة",
    caption_en: "Field site preparation at Zomra East — New Cairo",
    alt_ar: "تجهيز موقع مشروع زمرة إيست القاهرة الجديدة - شركة العمران للمقاولات العامة",
    alt_en: "Zomra East New Cairo site preparation by EL OMRAN General Contracting",
    stage_order: 1,
    captured_date: "2026-12-01",
    is_approved: true,
  },
  {
    id: "media-zomra-2",
    project_id: "zomra-east",
    service_slug: "excavation-demolition",
    category: "excavation",
    media_type: "image",
    media_url: "/images/projects/deep-foundation-rebar.jpg",
    caption_ar: "أعمال الحفر العميق وتجهيز الأساسات والتسليح بالموقع",
    caption_en: "Deep foundation excavation and heavy reinforcement preparation on site",
    alt_ar: "أعمال الحفر والأساسات العميقة - شركة العمران للمقاولات العامة",
    alt_en: "Deep foundation excavation and rebar works by EL OMRAN",
    stage_order: 2,
    captured_date: "2026-12-05",
    is_approved: true,
  },
  {
    id: "media-zomra-3",
    project_id: "zomra-east",
    service_slug: "steel-reinforcement",
    category: "reinforcement",
    media_type: "image",
    media_url: "/images/projects/night-slab-pump.jpg",
    caption_ar: "تجهيز شبكات حديد التسليح والأسقف استعداداً للصب الليلي",
    caption_en: "Slab steel reinforcement mesh and pump setup for night casting",
    alt_ar: "حديد تسليح الأسقف ومضخة الخرسانة - شركة العمران للمقاولات",
    alt_en: "Slab rebar reinforcement and concrete boom pump by EL OMRAN",
    stage_order: 3,
    captured_date: "2026-12-08",
    is_approved: true,
  },
  {
    id: "media-zomra-4",
    project_id: "zomra-east",
    service_slug: "formwork-carpentry",
    category: "formwork",
    media_type: "image",
    media_url: "/images/projects/footing-formwork.jpg",
    caption_ar: "أعمال الشدات والنجارة المسلحة ومراجعة المساحة والوزنات قبل الصب",
    caption_en: "Structural footing formwork carpentry and surveying alignment before casting",
    alt_ar: "أعمال الشدات والنجارة للقواعد الخرسانية - شركة العمران",
    alt_en: "Footing formwork carpentry and total station surveying by EL OMRAN",
    stage_order: 4,
    captured_date: "2026-12-10",
    is_approved: true,
  },
  {
    id: "media-zomra-5",
    project_id: "zomra-east",
    service_slug: "reinforced-concrete",
    category: "concrete_casting",
    media_type: "image",
    media_url: "/images/projects/night-dual-pumps.jpg",
    caption_ar: "صب الخرسانة المسلحة ليلاً بمضختين متزامنتين وفق المواصفات القياسية",
    caption_en: "Nighttime reinforced concrete casting with dual boom pumps per specs",
    alt_ar: "صب الخرسانة المسلحة ليلاً بمضختين - شركة العمران للمقاولات العامة",
    alt_en: "Night concrete casting with dual boom pumps by EL OMRAN",
    stage_order: 5,
    captured_date: "2026-12-12",
    is_approved: true,
  },
  {
    id: "media-zomra-6",
    project_id: "zomra-east",
    service_slug: "general-contracting",
    category: "masonry",
    media_type: "image",
    media_url: "/images/projects/structural-crane-frame.jpg",
    caption_ar: "تقدم الهيكل الخرساني متعدد الأدوار وأعمال الرفع بالموقع",
    caption_en: "Multi-story structural frame progress and mobile crane operations on site",
    alt_ar: "الهيكل الخرساني متعدد الطوابق والونش بالموقع - شركة العمران",
    alt_en: "Multi-story structural frame and crane site view by EL OMRAN",
    stage_order: 6,
    captured_date: "2026-12-15",
    is_approved: true,
  },
  {
    id: "media-zomra-7",
    project_id: "zomra-east",
    service_slug: "waterproofing-works",
    category: "concrete_casting",
    media_type: "image",
    media_url: "/images/projects/concrete-night.png",
    caption_ar: "أعمال الخرسانة والمعدات الليلية وتنظيم الموقع",
    caption_en: "Nighttime structural concrete and coordinated site equipment",
    alt_ar: "موقع صب خرسانة ليلي شركة العمران للمقاولات",
    alt_en: "Night concrete site operations by EL OMRAN",
    stage_order: 5,
    captured_date: "2026-12-16",
    is_approved: true,
  },
  {
    id: "media-zomra-8",
    project_id: "zomra-east",
    service_slug: "water-sewage-networks",
    category: "site_preparation",
    media_type: "image",
    media_url: "/images/projects/pipe-crane.jpg",
    caption_ar: "رفع ومناولة مهمات ومواسير البنية التحتية بالموقع",
    caption_en: "Infrastructure pipe handling and crane logistics on site",
    alt_ar: "معدات ومواسير البنية التحتية - شركة العمران للمقاولات",
    alt_en: "Infrastructure pipe and crane logistics by EL OMRAN",
    stage_order: 1,
    captured_date: "2026-12-18",
    is_approved: true,
  },
];

export const DEFAULT_PROJECT_UPDATES: ProjectUpdateItem[] = [
  {
    id: "upd-zomra-1",
    project_id: "zomra-east",
    update_date: "2026-12-01",
    status: "in_progress",
    title_ar: "استلام الموقع وتجهيز الأعمال الميدانية",
    title_en: "Site Mobilization & Initial Preparation",
    description_ar:
      "بدء التجهيزات الميدانية والرفع المساحي وتجهيز مسارات العمل في مشروع Zomra East بالقاهرة الجديدة تمهيداً لبدء البنود التعاقدية.",
    description_en:
      "Initiated field mobilization, topographic surveying, and site setup at Zomra East, New Cairo in preparation for contracted civil packages.",
    is_approved: true,
  },
  {
    id: "upd-zomra-2",
    project_id: "zomra-east",
    update_date: "2026-12-15",
    status: "in_progress",
    title_ar: "متابعة أعمال تجهيز الموقع والحفر",
    title_en: "Ongoing Site Preparation & Excavation Works",
    description_ar:
      "تستمر فرق العمل في تنفيذ أعمال تجهيز الموقع والحفر وفق الرسومات المعتمدة وبإشراف مهندسي الجودة والسلامة المهنية.",
    description_en:
      "Field teams continue executing site preparation and excavation works aligned with approved drawings and QA/HSE supervision.",
    is_approved: true,
  },
];

// Legacy exports kept for seamless compatibility with existing components
export const SERVICES = DEFAULT_SERVICES.map((s) => ({
  id: s.code,
  slug: s.slug,
  name: s.name_ar,
  nameEn: s.name_en,
  desc: s.short_desc_ar,
  image: s.image_url,
  localImage: s.image_url,
}));

export const PROJECTS = DEFAULT_PROJECTS.map((p) => ({
  id: p.id,
  slug: p.slug,
  name: p.name_ar,
  subName: p.sub_name_ar,
  nameEn: p.name_en,
  client: p.client_ar,
  status:
    p.status === "completed"
      ? "مكتمل"
      : p.status === "upcoming"
      ? "قادم"
      : "جارٍ التنفيذ",
  statusColor: p.status === "completed" ? "gold" : "blue",
  location: p.location_ar,
  image: p.image_url,
  localImage: p.image_url,
  scope: p.scope_summary_ar,
  featured: p.featured,
}));

export const WHY_US = [
  {
    icon: "bolt",
    title: "سرعة التنفيذ وحل المشكلات",
    titleEn: "Rapid Execution & Problem Solving",
    desc: "تتميز خدماتنا الميدانية بالسرعة والمرونة للتعامل مع تحديات المواقع وتجنب أي تأخير.",
    descEn:
      "Agile field teams equipped to resolve site challenges swiftly and prevent schedule delays.",
  },
  {
    icon: "award",
    title: "جودة هندسية موثوقة",
    titleEn: "Reliable Engineering Quality",
    desc: "نطبق معايير صارمة لضبط الجودة والسلامة في جميع مراحل التنفيذ والمتابعة اليومية.",
    descEn:
      "Strict QA/QC and safety standards enforced across every construction phase and inspection.",
  },
  {
    icon: "coins",
    title: "أسعار تنافسية وقيمة مضافة",
    titleEn: "Competitive Value Engineering",
    desc: "نقدم حلولاً هندسية فعالة وموفرة للتكاليف دون المساس بجودة المواد أو كفاءة البناء.",
    descEn:
      "Cost-effective engineering solutions without compromising structural integrity or materials.",
  },
  {
    icon: "calendar",
    title: "التزام صارم بالمواعيد",
    titleEn: "Strict Schedule Adherence",
    desc: "نلتزم بالجداول الزمنية المحددة ونسلم جميع المشروعات في المواعيد المتفق عليها بدقة تامة.",
    descEn:
      "Disciplined project scheduling ensuring milestone delivery strictly on agreed timelines.",
  },
  {
    icon: "briefcase",
    title: "خبرة في المشروعات القومية",
    titleEn: "Major Project Track Record",
    desc: "سجل عملي من المشاركة الفعالة في مشروعات استراتيجية وإنشائية بمصر أكسبنا ثقة كبار المقاولين.",
    descEn:
      "Proven field participation in strategic national and private developments across Egypt.",
  },
  {
    icon: "wrench",
    title: "مرونة في الحلول الهندسية",
    titleEn: "Adaptive Technical Solutions",
    desc: "نمتلك القدرة على التكيف وتقديم بدائل هندسية عملية لمواجهة كافة المعوقات الميدانية بكفاءة.",
    descEn:
      "Practical engineering adaptability to overcome complex on-site conditions efficiently.",
  },
];

export const PROCESS = [
  {
    step: "01",
    title: "دراسة وتدقيق المشروع",
    titleEn: "Project Study & Review",
    desc: "تحليل كراسة الشروط والمخططات الهندسية وتقييم الموقع ميدانياً.",
    descEn: "Reviewing specifications, engineering drawings, and site conditions.",
  },
  {
    step: "02",
    title: "التخطيط والجدولة الزمنية",
    titleEn: "Planning & Scheduling",
    desc: "إعداد المخطط التنفيذي وتوزيع المهام وتحديد الاحتياجات والمعدات.",
    descEn: "Preparing execution schedules, resource allocation, and equipment plans.",
  },
  {
    step: "03",
    title: "التنفيذ الميداني المعتمد",
    titleEn: "Approved Field Execution",
    desc: "بدء الحفر والصب والأعمال المدنية والتشطيبات بأحدث المعدات والأساليب الهندسية.",
    descEn: "Executing civil, structural, and finishing trades to engineering drawings.",
  },
  {
    step: "04",
    title: "مراقبة الجودة والسلامة",
    titleEn: "QA/QC & HSE Supervision",
    desc: "متابعة دورية من مهندسي الجودة واختبار العينات للتأكد من مطابقتها للمواصفات.",
    descEn: "Continuous engineering inspection, material testing, and HSE compliance.",
  },
  {
    step: "05",
    title: "التسليم والاختبار النهائي",
    titleEn: "Testing & Final Handover",
    desc: "إجراء الاختبارات النهائية وتسليم الأعمال للجهة المالكة مع كامل وثائق الجودة.",
    descEn: "Conducting final compliance tests and formal project handover documentation.",
  },
];

export const NAV_LINKS = [
  { href: "#about", label: "من نحن", labelEn: "About" },
  { href: "#services", label: "خدماتنا", labelEn: "Services" },
  { href: "#projects", label: "المشروعات", labelEn: "Projects" },
  { href: "#why-us", label: "ميزاتنا", labelEn: "Why Us" },
  { href: "#quality", label: "الجودة والسلامة", labelEn: "Quality & HSE" },
  { href: "#contact", label: "طلب عرض سعر", labelEn: "Request Quote" },
];

export const PARTNERS = [
  {
    name: "شركة كونكورد للمقاولات",
    nameEn: "Concord Engineering & Contracting",
    logo: "/images/concord_logo.png",
    description: "شريك في مشروع مستقبل مصر القومي",
    descriptionEn: "Partner in Mustaqbal Masr National Project",
  },
  {
    name: "مجموعة السعود جروب",
    nameEn: "El Soadaa Group",
    logo: "/images/elsoadaa_logo.png",
    description: "شريك في مشاريع الساحل الشمالي",
    descriptionEn: "Partner in North Coast Developments",
  },
];

export function getNavHref(hashHref: string, locale: Locale, isHome: boolean): string {
  const prefix = locale === "en" ? "/en" : "/";
  if (isHome) return hashHref;
  return `${prefix}${hashHref}`;
}
