import type { Locale } from './config'

export type ProjectCopy = {
  category: string
  description: string
  deliverables: string[]
}

export type Dictionary = {
  meta: { title: string; description: string }
  nav: { home: string; about: string; work: string; toolkit: string; contact: string }
  a11y: {
    logo: string
    primaryNav: string
    mobileNav: string
    openMenu: string
    closeMenu: string
    changeLanguage: string
  }
  header: { hire: string }
  hero: {
    sideLabel: string
    srTitle: string
    lockup: [string, string]
    available: string
    scroll: string
  }
  ticker: string[]
  about: {
    eyebrow: string
    heading: string
    p1: string
    p2: string
    ctaContact: string
    ctaExperience: string
    ctaSoftware: string
    phoneLabel: string
    portfolioLabel: string
    portfolioValue: string
    portraitAlt: string
    portraitBadge: string
    nameLatin: string
    nameArabic: string
  }
  work: {
    eyebrow: string
    headingTop: string
    headingBottom: string
    intro: string
    keepScrolling: string
    openProject: string
    projectMeta: string
    deliverables: string
    tools: string
    startProject: string
    nextProject: string
    close: string
    prevImage: string
    nextImage: string
    showImage: string
  }
  projects: ProjectCopy[]
  toolkit: {
    eyebrow: string
    headingTop: string
    headingBottom: string
    intro: string
    aiTools: string
    uses: [string, string, string]
  }
  contact: {
    eyebrow: string
    headingTop: string
    headingBottom: string
    body: string
    downloadCv: string
    email: string
    whatsapp: string
    backToTop: string
    footerName: string
  }
  hirePill: {
    short: string
    long: string
    role: string
    cta: string
    dismiss: string
  }
}

const en: Dictionary = {
  meta: {
    title: 'Haneen El-Sherbeny — Senior Graphic Designer | Portfolio 2026',
    description:
      'Portfolio of Haneen El-Sherbeny (حنين الشربيني), a senior graphic designer specialized in social media and digital content creation — campaigns, brand identity and motion that pair creativity with marketing strategy.',
  },
  nav: { home: 'Home', about: 'About', work: 'Work', toolkit: 'Toolkit', contact: 'Contact' },
  a11y: {
    logo: 'Haneen El-Sherbeny — back to top',
    primaryNav: 'Primary',
    mobileNav: 'Mobile',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    changeLanguage: 'Change language',
  },
  header: { hire: 'Hire me' },
  hero: {
    sideLabel: 'CREATIVE PORTFOLIO — 2026',
    srTitle: 'Haneen El-Sherbeny (حنين الشربيني) — Portfolio 2026, graphic designer',
    lockup: ['GRAPHIC', 'DESIGNER'],
    available: 'Available for freelance',
    scroll: 'Scroll to explore',
  },
  ticker: [
    'Social media design',
    'Brand identity',
    'Campaign visuals',
    'AI-assisted workflow',
    'Arabic & English typography',
  ],
  about: {
    eyebrow: '01 — About',
    heading: 'HELLO!',
    p1: 'I’m a Graphic Designer passionate about creating impactful visual experiences.',
    p2: 'I specialize in social media design, advertising, branding, and visual identities, combining creativity and storytelling to bring ideas to life. I’m always eager to learn, explore new styles, and create meaningful designs that make a lasting impression.',
    ctaContact: 'Contact',
    ctaExperience: 'Experience',
    ctaSoftware: 'Software',
    phoneLabel: 'Phone',
    portfolioLabel: 'Portfolio',
    portfolioValue: '2022 – Present | Graphic Designer',
    portraitAlt:
      'Portrait of Haneen El-Sherbeny, senior graphic designer, in a taupe headscarf and pink corduroy shirt against a soft blue backdrop',
    portraitBadge: 'Portrait — 26',
    nameLatin: 'Haneen El-Sherbeny',
    nameArabic: 'حَـنِـيـنْ الشّـربِـيـنِـي',
  },
  work: {
    eyebrow: '02 — Selected work',
    headingTop: 'SOCIAL MEDIA',
    headingBottom: 'DESIGNS',
    intro: 'Scroll-stopping content built for brands that live on the feed.',
    keepScrolling: 'Keep scrolling',
    openProject: 'Open {title} project details',
    projectMeta: '{year} — Project {n} / {total}',
    deliverables: 'Deliverables',
    tools: 'Tools',
    startProject: 'Start a project',
    nextProject: 'Next project',
    close: 'Close project details',
    prevImage: 'Previous image',
    nextImage: 'Next image',
    showImage: 'Show image {n} of {total}',
  },
  projects: [
    {
      category: 'Food & Beverage — Campaign',
      description:
        'A dessert-forward social campaign built around one appetite-driving hero: golden kunafa against deep purple satin. The launch rolled out as a carousel and story series, pairing macro texture shots with warm, gilded lighting to stop the scroll and turn cravings into orders.',
      deliverables: ['Social campaign', 'Art direction', 'Content shoot direction', 'Posters'],
    },
    {
      category: 'Ramadan — Restaurant',
      description:
        'A Ramadan dining campaign that turns the iftar table into a scene. Lantern glow, deep indigo shadows and a warm amber accent carried the promo posts, menu stories and countdown designs across the holy month.',
      deliverables: ['Ramadan campaign', 'Key visual', 'Menu design', 'Story series'],
    },
    {
      category: 'Automotive — Social Ad',
      description:
        'Performance tire ads with a warning-stripe energy. Neon yellow chevrons, drifting smoke and hard studio light put the tread front and center, giving the brand a bold, instantly recognizable feed presence.',
      deliverables: ['Social ads', 'Product retouching', 'Ad banners'],
    },
    {
      category: 'Automotive — Product',
      description:
        'A chrome-forward product series for an alloy wheel line. Red and violet studio reflections give the metal its late-night shine, rolled out across carousel posts and spec sheets that feel as fast as the product.',
      deliverables: ['Product visuals', 'Carousel posts', 'Retouching'],
    },
    {
      category: 'Coffee — Product Launch',
      description:
        'The launch identity for an iced coffee line. Violet and cyan neon set a late-night café mood, while pour shots and condensation close-ups made the first post impossible to scroll past.',
      deliverables: ['Launch campaign', 'Social posts', 'Menu visuals'],
    },
    {
      category: 'Real Estate — Editorial',
      description:
        'An editorial property series where lighting sells the space. Dusk exteriors and ambient violet-cyan interiors frame each room as a calm escape from the city, designed for listing galleries and social highlights.',
      deliverables: ['Property editorial', 'Listing galleries', 'Social highlights'],
    },
  ],
  toolkit: {
    eyebrow: '03 — Toolkit',
    headingTop: 'MY CREATIVE',
    headingBottom: 'TOOLKIT',
    intro:
      'From the first sketch to the final export — a daily stack tuned for speed, polish and AI-assisted iteration.',
    aiTools: 'AI Tools',
    uses: [
      'Photo Manipulation, Digital Compositing & Social Media Design',
      'Brand Identity, Vector Design & Creative Typography',
      'AI-Assisted Ideation, Visual Exploration & Creative Production',
    ],
  },
  contact: {
    eyebrow: '04 — Let’s work together',
    headingTop: 'THANKS FOR',
    headingBottom: 'EXPLORING!',
    body: 'Have a project in mind? I’m always open to exciting creative opportunities and collaborations. Let’s turn great ideas into impactful visual experiences.',
    downloadCv: 'Download my CV',
    email: 'Email Me',
    whatsapp: 'Let’s talk on WhatsApp',
    backToTop: 'Back to top ↑',
    footerName: 'سامي الأمير الشربيني',
  },
  hirePill: {
    short: 'Available for hire',
    long: 'Haneen is available for hire',
    role: 'Graphic designer',
    cta: 'Hire',
    dismiss: 'Dismiss hire banner',
  },
}

const ar: Dictionary = {
  meta: {
    title: 'حنين الشربيني — مصممة جرافيك | بورتفوليو 2026',
    description:
      'بورتفوليو حنين الشربيني، مصممة جرافيك متخصصة في تصميم السوشيال ميديا والمحتوى الرقمي — حملات إعلانية، هوية بصرية وموشن بيمزج الإبداع مع استراتيجية التسويق.',
  },
  nav: { home: 'الرئيسية', about: 'نبذة عني', work: 'أعمالي', toolkit: 'الأدوات', contact: 'تواصل' },
  a11y: {
    logo: 'حنين الشربيني — رجوع للأعلى',
    primaryNav: 'القائمة الرئيسية',
    mobileNav: 'قائمة الموبايل',
    openMenu: 'افتح قائمة التنقل',
    closeMenu: 'اقفل قائمة التنقل',
    changeLanguage: 'تغيير اللغة',
  },
  header: { hire: 'وظّفني' },
  hero: {
    sideLabel: 'بورتفوليو إبداعي — 2026',
    srTitle: 'حنين الشربيني — بورتفوليو 2026، مصممة جرافيك',
    lockup: ['مصممة', 'جرافيك'],
    available: 'متاحة للعمل الحر',
    scroll: 'انزل للاستكشاف',
  },
  ticker: [
    'تصميم السوشيال ميديا',
    'الهوية البصرية',
    'حملات إعلانية',
    'شغل بمساعدة الذكاء الاصطناعي',
    'تايبوجرافي عربي وإنجليزي',
  ],
  about: {
    eyebrow: '01 — نبذة عني',
    heading: 'أهلاً!',
    p1: 'أنا مصممة جرافيك شغوفة بصناعة تجارب بصرية مؤثرة.',
    p2: 'متخصصة في تصميم السوشيال ميديا والإعلانات والهوية البصرية، وبدمج الإبداع ورواية القصة بحوّل الأفكار لواقع. دايماً متحمسة أتعلم وأكتشف أساليب جديدة وأصمم شغل يترك أثر حقيقي.',
    ctaContact: 'تواصل',
    ctaExperience: 'الخبرة',
    ctaSoftware: 'البرامج',
    phoneLabel: 'الهاتف',
    portfolioLabel: 'البورتفوليو',
    portfolioValue: '2022 – الآن | مصممة جرافيك',
    portraitAlt: 'صورة شخصية لحنين الشربيني، مصممة جرافيك، بوشاح بيج وقميص وردي على خلفية زرقاء هادية',
    portraitBadge: 'بورتريه — 26',
    nameLatin: 'Haneen El-Sherbeny',
    nameArabic: 'حَـنِـيـنْ الشّـربِـيـنِـي',
  },
  work: {
    eyebrow: '02 — أعمال مختارة',
    headingTop: 'سوشيال ميديا',
    headingBottom: 'تصاميم',
    intro: 'محتوى يوقف السكرول، مصمم لبراندات تعيش على الفيد.',
    keepScrolling: 'كمّل نزول',
    openProject: 'افتح تفاصيل مشروع {title}',
    projectMeta: '{year} — مشروع {n} / {total}',
    deliverables: 'المخرجات',
    tools: 'الأدوات',
    startProject: 'ابدأ مشروعك',
    nextProject: 'المشروع التالي',
    close: 'إغلاق تفاصيل المشروع',
    prevImage: 'الصورة السابقة',
    nextImage: 'الصورة التالية',
    showImage: 'اعرض صورة {n} من {total}',
  },
  projects: [
    {
      category: 'أغذية ومشروبات — حملة',
      description:
        'حملة سوشيال ميديا نجمها الأساسي الكنافة الذهبية على ستان بنفسجي غامق. انطلقت الحملة كسلسلة كاروسيل وستوري، بصور ماكرو وإضاءة دافئة توقف السكرول وتحوّل الشهية لطلبات.',
      deliverables: ['حملة سوشيال ميديا', 'إدارة فنية', 'إخراج تصوير المحتوى', 'بوسترات'],
    },
    {
      category: 'رمضان — مطاعم',
      description:
        'حملة إفطار رمضانية بتحوّل سفرة الإفطار لمشهد سينمائي: ضوء الفوانيس، ظلال نيلي غامق ولمسة كهرماني دافئة رافقت بوستات الحملة وستوريز المنيو وتصاميم العد التنازلي طول الشهر الكريم.',
      deliverables: ['حملة رمضانية', 'كيف فيجوال', 'تصميم منيو', 'سلسلة ستوريز'],
    },
    {
      category: 'سيارات — إعلان سوشيال',
      description:
        'إعلانات إطارات أداء بروح تحذيرية: شيفرونات أصفر نيون، دخان انزلاق وإضاءة استوديو قوية تخلّي النقشة نجم الإعلان وتمنح البراند حضور مميز في الفيد.',
      deliverables: ['إعلانات سوشيال', 'ريتاتش منتجات', 'بانرات إعلانية'],
    },
    {
      category: 'سيارات — منتج',
      description:
        'سلسلة منتجات لجنوط الألوي الكروم، بانعكاسات أحمر وبنفسجي من الاستوديو تدي المعدن لمعة السهرة، واتنشرت في بوستات كاروسيل ومواصفات بتحس إنها سريعة زي المنتج نفسه.',
      deliverables: ['صور منتجات', 'بوستات كاروسيل', 'ريتاتش'],
    },
    {
      category: 'قهوة — إطلاق منتج',
      description:
        'هوية إطلاق لخط قهوة آيس. نيون بنفسجي وسماوي صنع مود كافيه السهرة، ولقطات الصبّ والتكثيف خلّت أول بوست مستحيل يتعدّى.',
      deliverables: ['حملة إطلاق', 'بوستات سوشيال', 'فيجوالز منيو'],
    },
    {
      category: 'عقارات — إيديتوريال',
      description:
        'سلسلة إيديتوريال للعقارات الإضاءة فيها هي اللي بتبيع المكان: خارجي وقت الغروب وداخلي بإضاءة بنفسجية وسماوية هادية، مصممة لجاليري الوحدات وهايلايتس السوشيال.',
      deliverables: ['إيديتوريال عقاري', 'جاليري الوحدات', 'هايلايتس سوشيال'],
    },
  ],
  toolkit: {
    eyebrow: '03 — الأدوات',
    headingTop: 'أدواتي',
    headingBottom: 'الإبداعية',
    intro: 'من أول اسكتش لآخر إكسبورت — ستاك يومي مضبوط للسرعة والجودة والتنفيذ بمساعدة الذكاء الاصطناعي.',
    aiTools: 'أدوات الذكاء الاصطناعي',
    uses: [
      'تعديل الصور، الدمج الرقمي وتصميم السوشيال ميديا',
      'الهوية البصرية، تصميم الفيكتور والتايبوجرافي الإبداعي',
      'توليد الأفكار، الاستكشاف البصري والإنتاج الإبداعي بمساعدة الذكاء الاصطناعي',
    ],
  },
  contact: {
    eyebrow: '04 — يلا نشتغل مع بعض',
    headingTop: 'شكراً',
    headingBottom: 'على المرور!',
    body: 'عندك مشروع في بالك؟ دايماً منفتحة على الفرص الإبداعية والتعاون. خلّينا نحوّل الأفكار الحلوة لتجارب بصرية مؤثرة.',
    downloadCv: 'حمّل السيرة الذاتية',
    email: 'راسلني',
    whatsapp: 'نتكلم على واتساب',
    backToTop: 'رجوع للأعلى ↑',
    footerName: 'سامي الأمير الشربيني',
  },
  hirePill: {
    short: 'متاحة للعمل',
    long: 'حنين متاحة للعمل',
    role: 'مصممة جرافيك',
    cta: 'وظّفني',
    dismiss: 'إغلاق بانر التوظيف',
  },
}

const fr: Dictionary = {
  meta: {
    title: 'Haneen El-Sherbeny — Graphiste senior | Portfolio 2026',
    description:
      'Portfolio de Haneen El-Sherbeny, graphiste senior spécialisée en design pour réseaux sociaux et création de contenu digital — campagnes, identité de marque et motion alliant créativité et stratégie marketing.',
  },
  nav: { home: 'Accueil', about: 'À propos', work: 'Projets', toolkit: 'Outils', contact: 'Contact' },
  a11y: {
    logo: 'Haneen El-Sherbeny — retour en haut',
    primaryNav: 'Navigation principale',
    mobileNav: 'Navigation mobile',
    openMenu: 'Ouvrir le menu de navigation',
    closeMenu: 'Fermer le menu de navigation',
    changeLanguage: 'Changer de langue',
  },
  header: { hire: 'M’engager' },
  hero: {
    sideLabel: 'PORTFOLIO CRÉATIF — 2026',
    srTitle: 'Haneen El-Sherbeny — Portfolio 2026, graphiste',
    lockup: ['DESIGNER', 'GRAPHIQUE'],
    available: 'Disponible en freelance',
    scroll: 'Faites défiler',
  },
  ticker: [
    'Design pour réseaux sociaux',
    'Identité de marque',
    'Visuels de campagne',
    'Workflow assisté par IA',
    'Typographie arabe et latine',
  ],
  about: {
    eyebrow: '01 — À propos',
    heading: 'SALUT !',
    p1: 'Je suis graphiste, passionnée par la création d’expériences visuelles marquantes.',
    p2: 'Je me spécialise en design pour réseaux sociaux, publicité, branding et identités visuelles, en combinant créativité et narration pour donner vie aux idées. Toujours curieuse d’apprendre, d’explorer de nouveaux styles et de créer des designs qui laissent une impression durable.',
    ctaContact: 'Contacter',
    ctaExperience: 'Parcours',
    ctaSoftware: 'Logiciels',
    phoneLabel: 'Téléphone',
    portfolioLabel: 'Portfolio',
    portfolioValue: '2022 – Aujourd’hui | Graphiste',
    portraitAlt:
      'Portrait de Haneen El-Sherbeny, graphiste senior, en foulard beige et chemise en velours côtelé rose sur un fond bleu doux',
    portraitBadge: 'Portrait — 26',
    nameLatin: 'Haneen El-Sherbeny',
    nameArabic: 'حَـنِـيـنْ الشّـربِـيـنِـي',
  },
  work: {
    eyebrow: '02 — Sélection',
    headingTop: 'RÉSEAUX SOCIAUX',
    headingBottom: 'DESIGN',
    intro: 'Un contenu qui arrête le scroll, conçu pour les marques qui vivent sur le feed.',
    keepScrolling: 'Continuez à défiler',
    openProject: 'Ouvrir les détails du projet {title}',
    projectMeta: '{year} — Projet {n} / {total}',
    deliverables: 'Livrables',
    tools: 'Outils',
    startProject: 'Démarrer un projet',
    nextProject: 'Projet suivant',
    close: 'Fermer les détails du projet',
    prevImage: 'Image précédente',
    nextImage: 'Image suivante',
    showImage: 'Afficher l’image {n} sur {total}',
  },
  projects: [
    {
      category: 'Agroalimentaire — Campagne',
      description:
        'Une campagne sociale centrée sur un dessert : le kunafa doré sur un satin violet profond. Le lancement s’est déployé en carrousel et en stories, associant macrophotographie et lumière dorée pour arrêter le scroll et transformer l’envie en commandes.',
      deliverables: ['Campagne sociale', 'Direction artistique', 'Direction de shooting', 'Affiches'],
    },
    {
      category: 'Ramadan — Restaurant',
      description:
        'Une campagne de restauration ramadane qui transforme la table de l’iftar en scène. Lueur des lanternes, ombres indigo profondes et accent ambré ont porté les posts promo, les stories du menu et les designs de compte à rebours durant tout le mois sacré.',
      deliverables: ['Campagne Ramadan', 'Key visual', 'Design de menu', 'Série de stories'],
    },
    {
      category: 'Automobile — Pub sociale',
      description:
        'Des publicités pour pneus performance à l’énergie d’un bandeau de danger. Chevrons jaune néon, fumée de drift et lumière studio dure placent la bande de roulement au premier plan pour une présence immédiatement reconnaissable.',
      deliverables: ['Pubs sociales', 'Retouche produit', 'Bannières publicitaires'],
    },
    {
      category: 'Automobile — Produit',
      description:
        'Une série produit pour une gamme de jantes alliage, portée par le chrome. Les reflets rouge et violet du studio donnent au métal son éclat nocturne, décliné en carrousels et fiches techniques aussi rapides que le produit.',
      deliverables: ['Visuels produit', 'Posts carrousel', 'Retouche'],
    },
    {
      category: 'Café — Lancement produit',
      description:
        'L’identité de lancement d’une gamme de café glacé. Le néon violet et cyan installe une ambiance de café nocturne, tandis que les plans de versement et les gros plans de condensation rendent le premier post impossible à ignorer.',
      deliverables: ['Campagne de lancement', 'Posts sociaux', 'Visuels de menu'],
    },
    {
      category: 'Immobilier — Éditorial',
      description:
        'Une série éditoriale immobilière où la lumière vend l’espace. Extérieurs au crépuscule et intérieurs aux teintes violet-cyan présentent chaque pièce comme une échappée calme loin de la ville, pensée pour les galeries d’annonces et les highlights sociaux.',
      deliverables: ['Éditorial immobilier', 'Galeries d’annonces', 'Highlights sociaux'],
    },
  ],
  toolkit: {
    eyebrow: '03 — Outils',
    headingTop: 'MA BOÎTE',
    headingBottom: 'CRÉATIVE',
    intro:
      'Du premier croquis à l’export final — une stack quotidienne réglée pour la vitesse, la finition et l’itération assistée par IA.',
    aiTools: 'Outils IA',
    uses: [
      'Retouche photo, compositing digital et design pour réseaux sociaux',
      'Identité de marque, design vectoriel et typographie créative',
      'Idéation assistée par IA, exploration visuelle et production créative',
    ],
  },
  contact: {
    eyebrow: '04 — Travaillons ensemble',
    headingTop: 'MERCI',
    headingBottom: 'DE VOTRE VISITE !',
    body: 'Un projet en tête ? Je suis toujours ouverte aux collaborations créatives. Transformons de belles idées en expériences visuelles marquantes.',
    downloadCv: 'Télécharger mon CV',
    email: 'M’écrire',
    whatsapp: 'Discutons sur WhatsApp',
    backToTop: 'Retour en haut ↑',
    footerName: 'سامي الأمير الشربيني',
  },
  hirePill: {
    short: 'Disponible pour missions',
    long: 'Haneen est disponible',
    role: 'Graphiste',
    cta: 'Engager',
    dismiss: 'Fermer la bannière de recrutement',
  },
}

const es: Dictionary = {
  meta: {
    title: 'Haneen El-Sherbeny — Diseñadora gráfica senior | Portafolio 2026',
    description:
      'Portafolio de Haneen El-Sherbeny, diseñadora gráfica senior especializada en diseño para redes sociales y contenido digital — campañas, identidad de marca y motion que unen creatividad y estrategia de marketing.',
  },
  nav: { home: 'Inicio', about: 'Sobre mí', work: 'Proyectos', toolkit: 'Herramientas', contact: 'Contacto' },
  a11y: {
    logo: 'Haneen El-Sherbeny — volver arriba',
    primaryNav: 'Navegación principal',
    mobileNav: 'Navegación móvil',
    openMenu: 'Abrir menú de navegación',
    closeMenu: 'Cerrar menú de navegación',
    changeLanguage: 'Cambiar idioma',
  },
  header: { hire: 'Contrátame' },
  hero: {
    sideLabel: 'PORTAFOLIO CREATIVO — 2026',
    srTitle: 'Haneen El-Sherbeny — Portafolio 2026, diseñadora gráfica',
    lockup: ['DISEÑADORA', 'GRÁFICA'],
    available: 'Disponible para freelance',
    scroll: 'Desliza para explorar',
  },
  ticker: [
    'Diseño para redes sociales',
    'Identidad de marca',
    'Piezas de campaña',
    'Flujo con IA',
    'Tipografía árabe y latina',
  ],
  about: {
    eyebrow: '01 — Sobre mí',
    heading: '¡HOLA!',
    p1: 'Soy diseñadora gráfica, apasionada por crear experiencias visuales impactantes.',
    p2: 'Me especializo en diseño para redes sociales, publicidad, branding e identidades visuales, combinando creatividad y narrativa para dar vida a las ideas. Siempre con ganas de aprender, explorar nuevos estilos y crear diseños que dejen huella.',
    ctaContact: 'Contacto',
    ctaExperience: 'Experiencia',
    ctaSoftware: 'Software',
    phoneLabel: 'Teléfono',
    portfolioLabel: 'Portafolio',
    portfolioValue: '2022 – Actualidad | Diseñadora gráfica',
    portraitAlt:
      'Retrato de Haneen El-Sherbeny, diseñadora gráfica senior, con pañuelo color topo y camisa de pana rosa sobre un fondo azul suave',
    portraitBadge: 'Retrato — 26',
    nameLatin: 'Haneen El-Sherbeny',
    nameArabic: 'حَـنِـيـنْ الشّـربِـيـنِـي',
  },
  work: {
    eyebrow: '02 — Selección',
    headingTop: 'REDES SOCIALES',
    headingBottom: 'DISEÑO',
    intro: 'Contenido que detiene el scroll, creado para marcas que viven en el feed.',
    keepScrolling: 'Sigue deslizando',
    openProject: 'Abrir detalles del proyecto {title}',
    projectMeta: '{year} — Proyecto {n} / {total}',
    deliverables: 'Entregables',
    tools: 'Herramientas',
    startProject: 'Iniciar un proyecto',
    nextProject: 'Siguiente proyecto',
    close: 'Cerrar detalles del proyecto',
    prevImage: 'Imagen anterior',
    nextImage: 'Imagen siguiente',
    showImage: 'Ver imagen {n} de {total}',
  },
  projects: [
    {
      category: 'Alimentos y bebidas — Campaña',
      description:
        'Una campaña social centrada en un postre: kunafa dorada sobre satén violeta profundo. El lanzamiento se desplegó en carrusel y stories, combinando macro texturas con luz cálida para detener el scroll y convertir el antojo en pedidos.',
      deliverables: ['Campaña social', 'Dirección de arte', 'Dirección de rodaje', 'Carteles'],
    },
    {
      category: 'Ramadán — Restaurante',
      description:
        'Una campaña gastronómica de Ramadán que convierte la mesa del iftar en una escena. El brillo de los farolillos, las sombras índigo y un acento ámbar cálido acompañaron los posts, las stories de menú y las cuentas atrás durante todo el mes sagrado.',
      deliverables: ['Campaña de Ramadán', 'Key visual', 'Diseño de menú', 'Serie de stories'],
    },
    {
      category: 'Automoción — Anuncio social',
      description:
        'Anuncios de neumáticos de alto rendimiento con energía de señal de peligro. Galones amarillo neón, humo de derrape y luz de estudio dura ponen la banda de rodadura en primer plano para una presencia de marca inconfundible.',
      deliverables: ['Anuncios sociales', 'Retoque de producto', 'Banners publicitarios'],
    },
    {
      category: 'Automoción — Producto',
      description:
        'Una serie de producto para una gama de llantas de aleación con el cromo como protagonista. Los reflejos rojos y violetas del estudio dan al metal su brillo nocturno, en carruseles y fichas técnicas tan veloces como el producto.',
      deliverables: ['Visuales de producto', 'Posts de carrusel', 'Retoque'],
    },
    {
      category: 'Café — Lanzamiento',
      description:
        'La identidad de lanzamiento de una línea de café helado. El neón violeta y cian crea un ambiente de cafetería nocturna, y los planos de vertido y condensación hacen imposible pasar del primer post.',
      deliverables: ['Campaña de lanzamiento', 'Posts sociales', 'Visuales de menú'],
    },
    {
      category: 'Inmobiliario — Editorial',
      description:
        'Una serie editorial inmobiliaria donde la luz vende el espacio. Exteriores al atardecer e interiores en tonos violeta y cian presentan cada estancia como una escapada tranquila de la ciudad, pensada para galerías y destacados sociales.',
      deliverables: ['Editorial inmobiliario', 'Galerías de anuncios', 'Destacados sociales'],
    },
  ],
  toolkit: {
    eyebrow: '03 — Herramientas',
    headingTop: 'MI CAJA',
    headingBottom: 'CREATIVA',
    intro:
      'Del primer boceto al export final — un stack diario afinado para velocidad, pulido e iteración con IA.',
    aiTools: 'Herramientas de IA',
    uses: [
      'Retoque fotográfico, composición digital y diseño para redes sociales',
      'Identidad de marca, diseño vectorial y tipografía creativa',
      'Ideación con IA, exploración visual y producción creativa',
    ],
  },
  contact: {
    eyebrow: '04 — Trabajemos juntos',
    headingTop: '¡GRACIAS',
    headingBottom: 'POR EXPLORAR!',
    body: '¿Tienes un proyecto en mente? Siempre estoy abierta a oportunidades creativas y colaboraciones. Convirtamos grandes ideas en experiencias visuales memorables.',
    downloadCv: 'Descargar mi CV',
    email: 'Escríbeme',
    whatsapp: 'Hablemos por WhatsApp',
    backToTop: 'Volver arriba ↑',
    footerName: 'سامي الأمير الشربيني',
  },
  hirePill: {
    short: 'Disponible para trabajar',
    long: 'Haneen está disponible',
    role: 'Diseñadora gráfica',
    cta: 'Contratar',
    dismiss: 'Cerrar banner de contratación',
  },
}

export const dictionaries: Record<Locale, Dictionary> = { en, ar, fr, es }

export function getDictionary(locale: Locale) {
  return dictionaries[locale] ?? dictionaries.en
}
