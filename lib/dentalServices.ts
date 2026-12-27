export interface DentalServiceItem {
  name: string;
  description: string;
  href?: string;
}

export interface DentalServiceCategory {
  slug: string;
  href: string;
  hasDedicatedStaticPage?: boolean;
  title: string;
  shortLabel: string;
  subtitle: string;
  iconClass: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  heroHeadline: string;
  heroSummary: string;
  serviceType: string;
  treatments: DentalServiceItem[];
  clinicalApproach: string[];
  faqs: Array<{ question: string; answer: string }>;
  ctaLabel?: string;
  ctaHref?: string;
}

export const dentalServiceCategories: DentalServiceCategory[] = [
  {
    slug: 'general-dentistry',
    href: '/services/general-dentistry',
    hasDedicatedStaticPage: true,
    title: 'General Dentistry',
    shortLabel: 'General Dentistry',
    subtitle: 'Foundational Checkups & Preventive Care',
    iconClass: 'fa fa-stethoscope',
    metaTitle: 'General Dentistry Services | Dr. Jeinner Guerra',
    metaDescription:
      'Comprehensive dental exams, cleanings, digital X-rays, cavity fillings, root canal treatment, extractions, fluoride care, and sealants.',
    keywords: [
      'general dentistry',
      'comprehensive dental exams',
      'professional teeth cleaning',
      'root canal treatment',
    ],
    heroHeadline: 'Comprehensive Oral Care for Every Stage of Life',
    heroSummary:
      'Preventive checkups, digital imaging, gentle restorative fillings, and foundational treatments designed to protect natural teeth long-term.',
    serviceType: 'General Dental Care',
    treatments: [
      {
        name: 'Comprehensive Dental Exams',
        description:
          'Thorough clinical evaluations of teeth, gums, bite alignment, and existing dental restorations.',
      },
      {
        name: 'Professional Teeth Cleaning',
        description:
          'Ultrasonic and hand scaling to clear plaque, hardened tartar, and surface staining cleanly.',
      },
      {
        name: 'Dental X-Rays',
        description:
          'Low-dose digital imaging to detect interproximal decay, root health, and bone support early.',
      },
      {
        name: 'Cavity Fillings',
        description:
          'Conservative decay removal paired with natural-shade tooth restoration.',
      },
      {
        name: 'Root Canal Treatment',
        description:
          'Comfortable endodontic care to relieve pain, clear infection, and save natural teeth.',
      },
      {
        name: 'Tooth Extractions',
        description:
          'Gentle removal of non-restorable teeth with careful socket preservation and healing guidance.',
      },
      {
        name: 'Preventive Dental Care',
        description:
          'Structured recall visits, oral cancer screenings, and personalized daily home care plans.',
      },
      {
        name: 'Fluoride Treatments',
        description:
          'Targeted remineralizing varnish applications to strengthen vulnerable enamel surfaces.',
      },
      {
        name: 'Dental Sealants',
        description:
          'Protective resin coatings over deep molar grooves to block decay-causing plaque.',
      },
    ],
    clinicalApproach: [
      'Preventive diagnosis catches small enamel changes before extensive procedures are required.',
      'Low-radiation digital imaging makes evaluations clearer and more comfortable.',
      'Care plans coordinate seamlessly with cosmetic, periodontal, and restorative goals.',
    ],
    faqs: [
      {
        question: 'How often should I schedule a dental exam and cleaning?',
        answer:
          'Most adults benefit from exams and professional cleanings every six months, or more often when managing gum inflammation.',
      },
      {
        question: 'Are digital dental X-rays safe?',
        answer:
          'Modern digital sensors use significantly less radiation than older film systems while giving clearer diagnostic detail.',
      },
    ],
  },
  {
    slug: 'cosmetic-dentistry',
    href: '/services/cosmetic-dentistry',
    hasDedicatedStaticPage: true,
    title: 'Cosmetic Dentistry',
    shortLabel: 'Cosmetic Dentistry',
    subtitle: 'Porcelain Veneers & Smile Design',
    iconClass: 'fa fa-gem',
    metaTitle: 'Cosmetic Dentistry & Veneers | Dr. Jeinner Guerra',
    metaDescription:
      'Porcelain veneers, professional teeth whitening, smile makeovers, cosmetic bonding, gum contouring, tooth reshaping, and enamel restoration.',
    keywords: [
      'cosmetic dentistry',
      'porcelain veneers',
      'professional teeth whitening',
      'smile makeovers',
    ],
    heroHeadline: 'Conservative Aesthetics Designed Around Facial Harmony',
    heroSummary:
      'Minimally invasive smile enhancements combining ceramic artistry, whitening, bonding, and enamel preservation.',
    serviceType: 'Cosmetic Dental Care',
    treatments: [
      {
        name: 'Professional Teeth Whitening',
        description:
          'Clinician-supervised brightening protocols formulated for uniform shade lift and low sensitivity.',
      },
      {
        name: 'Porcelain Veneers',
        description:
          'Ultra-thin custom ceramics crafted to refine tooth proportions, brightness, and enamel strength.',
      },
      {
        name: 'Smile Makeovers',
        description:
          'Personalized Digital Smile Design treatment plans uniting veneers, whitening, and gum symmetry.',
      },
      {
        name: 'Cosmetic Dental Bonding',
        description:
          'Single-visit composite sculpting to close small gaps, repair chips, and refine worn edges.',
      },
      {
        name: 'Gum Contouring',
        description:
          'Precise soft-tissue shaping to balance uneven gumlines and reveal harmonious tooth proportions.',
      },
      {
        name: 'Tooth Reshaping',
        description:
          'Gentle micro-contouring of uneven incisal edges and minor overlaps without invasive prep.',
      },
      {
        name: 'Dental Enamel Restoration',
        description:
          'Minimally invasive techniques to reinforce worn, eroded, or micro-cracked tooth surfaces.',
      },
    ],
    clinicalApproach: [
      'Enamel-first preparation preserves healthy natural tooth structure.',
      'Digital mock-ups allow patients to preview shape and balance before final bonding.',
      'Ceramics and composites are shade-matched carefully under natural lighting.',
    ],
    faqs: [
      {
        question: 'Does teeth whitening lighten porcelain veneers or bonding?',
        answer:
          'Whitening brightens natural tooth enamel, whereas veneers and composite are custom-matched afterward when needed.',
      },
    ],
  },
  {
    slug: 'restorative-dentistry',
    href: '/services/restorative-dentistry',
    hasDedicatedStaticPage: true,
    title: 'Restorative Dentistry',
    shortLabel: 'Restorative Dentistry',
    subtitle: 'Implants, Crowns & Full Reconstruction',
    iconClass: 'fa fa-shield',
    metaTitle: 'Restorative Dentistry & Implants | Dr. Jeinner Guerra',
    metaDescription:
      'Dental implants, crowns, bridges, dentures, full mouth reconstruction, tooth-colored fillings, and ceramic inlays and onlays.',
    keywords: [
      'restorative dentistry',
      'dental implants',
      'full mouth reconstruction',
      'dental crowns and bridges',
    ],
    heroHeadline: 'Rebuilding Bite Strength, Function, and Natural Form',
    heroSummary:
      'Biocompatible restorations engineered to repair damaged teeth, replace missing spaces, and stabilize occlusion for long-term comfort.',
    serviceType: 'Restorative Dental Care',
    treatments: [
      {
        name: 'Dental Implants',
        description:
          'Root-form tooth replacements paired with custom crowns for stable, natural chewing function.',
      },
      {
        name: 'Dental Crowns',
        description:
          'Full-coverage ceramic or zirconia restorations protecting cracked or root-treated teeth.',
      },
      {
        name: 'Dental Bridges',
        description:
          'Fixed multi-tooth prosthetics engineered to span gaps cleanly and restore bite balance.',
      },
      {
        name: 'Dentures',
        description:
          'Precision full and partial removable appliances designed for facial support and fit.',
      },
      {
        name: 'Full Mouth Reconstruction',
        description:
          'Coordinated bite elevation and structural restoration for severely worn or complex dentitions.',
      },
      {
        name: 'Tooth-Colored Fillings',
        description:
          'Mercury-free composite resin restorations bonded seamlessly to match surrounding enamel.',
      },
      {
        name: 'Inlays and Onlays',
        description:
          'Custom lab-milled partial ceramic restorations when a cavity exceeds a direct filling.',
      },
    ],
    clinicalApproach: [
      'Occlusal diagnostics evaluate jaw balance before placing final prosthetics.',
      'Metal-free E.max and zirconia ceramics prioritize tissue health and fracture resistance.',
    ],
    faqs: [
      {
        question: 'When are inlays or onlays chosen over a full crown?',
        answer:
          'Inlays and onlays conserve more healthy tooth structure when cusps need reinforcement without full coverage.',
      },
    ],
  },
  {
    slug: 'orthodontics',
    href: '/services/orthodontics',
    hasDedicatedStaticPage: true,
    title: 'Orthodontic Services',
    shortLabel: 'Orthodontic Services',
    subtitle: 'Clear Aligners, Braces & Bite Balance',
    iconClass: 'fa fa-sliders',
    metaTitle: 'Orthodontic Services & Aligners | Dr. Jeinner Guerra',
    metaDescription:
      'Invisalign & clear aligners, traditional braces, teeth straightening, bite correction, overbite & underbite treatment, and retainers.',
    keywords: [
      'orthodontic services',
      'Invisalign clear aligners',
      'bite correction',
      'overbite underbite treatment',
    ],
    heroHeadline: 'Guided Tooth Alignment and Functional Bite Harmony',
    heroSummary:
      'Clear aligners, fixed braces, and retention protocols designed to align crowded teeth and improve long-term bite health.',
    serviceType: 'Orthodontic Dental Care',
    treatments: [
      {
        name: 'Invisalign & Clear Aligners',
        description:
          'Discreet, removable custom aligner trays planned digitally for gradual tooth movement.',
      },
      {
        name: 'Traditional Braces',
        description:
          'Predictable bracket-and-wire mechanics ideal for comprehensive crowding and complex rotations.',
      },
      {
        name: 'Teeth Straightening',
        description:
          'Conservative arch alignment for adults and teens seeking balanced spacing and symmetry.',
      },
      {
        name: 'Bite Correction',
        description:
          'Targeted occlusal leveling to reduce uneven enamel wear and jaw strain.',
      },
      {
        name: 'Overbite & Underbite Treatment',
        description:
          'Orthodontic guidance tailored to deep overbites, crossbites, and anterior alignment discrepancies.',
      },
      {
        name: 'Retainers',
        description:
          'Custom clear and fixed retention appliances protecting aligned smiles against relapse.',
      },
    ],
    clinicalApproach: [
      'Pre-veneer orthodontics minimizes tooth reduction in aesthetic cases.',
      'Digital arch scans let patients visualize progressive tooth movement clearly.',
    ],
    faqs: [
      {
        question: 'Why are retainers important after braces or clear aligners?',
        answer:
          'Teeth naturally drift over time; wearing prescribed retainers preserves alignment and protects your bite investment.',
      },
    ],
  },
  {
    slug: 'gum-periodontal-care',
    href: '/services/gum-periodontal-care',
    title: 'Gum & Periodontal Care',
    shortLabel: 'Gum & Periodontal Care',
    subtitle: 'Periodontal Health, Deep Cleaning & Soft Tissue',
    iconClass: 'fa fa-heartbeat',
    metaTitle: 'Gum & Periodontal Care | Dr. Jeinner Guerra',
    metaDescription:
      'Gingivitis treatment, periodontitis care, deep teeth cleaning, scaling and root planing, gum recession treatment, and periodontal surgery.',
    keywords: [
      'gum and periodontal care',
      'scaling and root planing',
      'gingivitis treatment',
      'gum recession treatment',
    ],
    heroHeadline: 'Healthy Gums Build the Foundation for Every Tooth & Veneer',
    heroSummary:
      'Targeted periodontal diagnostics, deep therapeutic cleanings, and soft-tissue care to stop gum bleeding, calm inflammation, and protect supporting bone.',
    serviceType: 'Periodontal Dental Care',
    treatments: [
      {
        name: 'Gingivitis Treatment',
        description:
          'Early-stage bacterial biofilm removal and targeted hygiene coaching to reverse redness and bleeding gums.',
      },
      {
        name: 'Periodontitis Treatment',
        description:
          'Structured multi-step periodontal care aimed at halting bone loss and stabilizing gum pockets.',
      },
      {
        name: 'Deep Teeth Cleaning',
        description:
          'Thorough below-the-gumline ultrasonic instrumentation to clear calculus in hard-to-reach zones.',
      },
      {
        name: 'Scaling & Root Planing',
        description:
          'Root-surface smoothing that removes subgingival tartar and helps healthy gum tissue reattach.',
      },
      {
        name: 'Gum Recession Treatment',
        description:
          'Assessment and soft-tissue protection for exposed tooth roots, sensitivity, and cosmetic margins.',
      },
      {
        name: 'Gum Disease Prevention',
        description:
          'Scheduled periodontal maintenance visits and home interdental protocols tailored to risk factors.',
      },
      {
        name: 'Periodontal Surgery',
        description:
          'Specialized surgical pocket reduction and regenerative procedures when non-surgical therapy needs support.',
      },
    ],
    clinicalApproach: [
      'Periodontal charting measures pocket depths accurately before starting cosmetic restorations.',
      'Ultrasonic scaling and gentle tissue handling prioritize patient comfort and fast healing.',
      'Maintenance intervals and home oral microbiome habits help keep inflammation quiet long-term.',
    ],
    faqs: [
      {
        question: 'Can gum bleeding be solved with toothpaste or supplements alone?',
        answer:
          'No. Persistent bleeding or deep pockets require mechanical tartar removal through deep cleaning or scaling and root planing first.',
      },
      {
        question: 'Why must gum health come before porcelain veneers?',
        answer:
          'Inflamed gums swell and bleed around veneer margins; calm, pink tissue ensures accurate impressions and clean ceramic integration.',
      },
    ],
  },
  {
    slug: 'pediatric-dentistry',
    href: '/services/pediatric-dentistry',
    title: 'Pediatric Dentistry',
    shortLabel: 'Pediatric Dentistry',
    subtitle: 'Gentle Preventive Dental Care for Kids',
    iconClass: 'fa fa-smile-o',
    metaTitle: 'Pediatric Dentistry for Kids | Dr. Jeinner Guerra',
    metaDescription:
      'Gentle children dental checkups, cavity treatment, baby teeth care, fluoride treatments, dental sealants, and pediatric preventive dentistry.',
    keywords: [
      'pediatric dentistry',
      'children dental checkups',
      'baby teeth care',
      'dental sealants for kids',
    ],
    heroHeadline: 'Calm, Positive Dental Habits Built From the First Visit',
    heroSummary:
      'Age-appropriate preventive checkups, gentle cavity care, fluoride varnish, and molar sealants focused on keeping primary and emerging permanent teeth healthy.',
    serviceType: 'Pediatric Dental Care',
    treatments: [
      {
        name: "Children's Dental Checkups",
        description:
          'Friendly, stress-free evaluations tracking tooth eruption, jaw growth, and brushing habits.',
      },
      {
        name: "Children's Cavity Treatment",
        description:
          'Conservative, gentle decay management preserving comfort and positive clinic experiences.',
      },
      {
        name: 'Baby Teeth Care',
        description:
          'Monitoring primary teeth spacing and enamel strength to guide permanent teeth into healthy positions.',
      },
      {
        name: 'Fluoride Treatments',
        description:
          'Quick topical fluoride varnish applications helping young enamel resist everyday sugars and acids.',
      },
      {
        name: 'Dental Sealants',
        description:
          'Painless protective barriers placed over newly erupted permanent molars to block pit-and-fissure decay.',
      },
      {
        name: 'Pediatric Preventive Dentistry',
        description:
          'Hands-on brushing coaching for parents and children plus early orthodontic growth screening.',
      },
    ],
    clinicalApproach: [
      'Tell-show-do communication builds lifelong comfort without dental anxiety.',
      'Protecting primary molars maintains space naturally for permanent adult dentition.',
      'Parents receive practical guidance on fluoride paste amounts, snacking timing, and sealants.',
    ],
    faqs: [
      {
        question: 'Why do baby teeth need cavity care if they fall out eventually?',
        answer:
          'Healthy baby teeth hold proper spacing for adult teeth, prevent pain and infection, and support clear speech and nutrition.',
      },
      {
        question: 'When are dental sealants best placed for children?',
        answer:
          'Sealants work best soon after permanent six-year and twelve-year molars finish erupting into the mouth.',
      },
    ],
  },
  {
    slug: 'oral-surgery-emergency-care',
    href: '/services/oral-surgery-emergency-care',
    title: 'Oral Surgery & Emergency Care',
    shortLabel: 'Oral Surgery & Emergency Care',
    subtitle: 'Urgent Pain Relief, Wisdom Teeth & Extractions',
    iconClass: 'fa fa-medkit',
    metaTitle: 'Oral Surgery & Emergency Dental Care | Dr. Guerra',
    metaDescription:
      'Wisdom teeth removal, tooth extractions, emergency dental care, broken tooth treatment, abscess care, oral surgery, and impacted teeth.',
    keywords: [
      'emergency dental care',
      'wisdom teeth removal',
      'broken tooth treatment',
      'dental abscess treatment',
    ],
    heroHeadline: 'Prompt Relief and Precise Surgical Care When Timing Matters',
    heroSummary:
      'Targeted diagnostics, comfortable extractions, impacted wisdom tooth management, and rapid stabilization for fractured teeth or acute dental infections.',
    serviceType: 'Oral Surgery and Emergency Dental Care',
    treatments: [
      {
        name: 'Wisdom Teeth Removal',
        description:
          'Careful surgical evaluation and extraction of problematic third molars threatening adjacent teeth.',
      },
      {
        name: 'Tooth Extractions',
        description:
          'Atraumatic extractions with clear post-operative healing protocols and replacement planning.',
      },
      {
        name: 'Emergency Dental Care',
        description:
          'Prompt triage and pain-relief treatment for sudden toothaches, swelling, or knocked teeth.',
      },
      {
        name: 'Broken Tooth Treatment',
        description:
          'Rapid assessment of fractured enamel, exposed dentin, or chipped crowns to restore stability.',
      },
      {
        name: 'Dental Abscess Treatment',
        description:
          'Urgent clinical drainage, infection control, and root or surgical management to protect overall health.',
      },
      {
        name: 'Oral Surgery',
        description:
          'Pre-prosthetic site preparation, root-tip care, and comfortable outpatient surgical procedures.',
      },
      {
        name: 'Impacted Tooth Treatment',
        description:
          'Diagnostic imaging and surgical exposure or removal of teeth trapped beneath gum or bone.',
      },
    ],
    clinicalApproach: [
      'Digital radiographs locate root anatomy and nerve pathways before any extraction begins.',
      'Gentle surgical technique minimizes swelling and speeds recovery.',
      'Severe swelling, fever, or facial pain receives immediate diagnostic priority.',
    ],
    faqs: [
      {
        question: 'What counts as a true dental emergency?',
        answer:
          'Facial swelling, throbbing dental pain, bleeding that will not stop, a knocked-out tooth, or a dental abscess should be examined promptly.',
      },
      {
        question: 'Do impacted wisdom teeth always need removal?',
        answer:
          'Not always—imaging evaluates whether third molars pose infection, cyst, or second-molar decay risks before recommending surgery.',
      },
    ],
  },
  {
    slug: 'oral-health-wellness',
    href: '/services/oral-health-wellness',
    title: 'Oral Health & Wellness',
    shortLabel: 'Oral Health & Wellness',
    subtitle: 'Breath, Sensitivity, Dry Mouth & Daily Habits',
    iconClass: 'fa fa-leaf',
    metaTitle: 'Oral Health & Wellness Guidance | Dr. Jeinner Guerra',
    metaDescription:
      'Bad breath treatment, sensitive teeth care, dry mouth management, enamel protection, oral hygiene consultations, and preventive education.',
    keywords: [
      'bad breath treatment',
      'sensitive teeth treatment',
      'dry mouth management',
      'enamel protection',
    ],
    heroHeadline: 'Targeted Solutions for Breath, Sensitivity & Enamel Longevity',
    heroSummary:
      'Evidence-based clinical care and daily habit coaching addressing halitosis triggers, dentin hypersensitivity, medication-induced dry mouth, and acid erosion.',
    serviceType: 'Oral Health and Wellness',
    treatments: [
      {
        name: 'Bad Breath Treatment',
        description:
          'Identifying tongue biofilm, gum pockets, tonsillar debris, or dry-mouth triggers behind persistent halitosis.',
      },
      {
        name: 'Sensitive Teeth Treatment',
        description:
          'Desensitizing agents, enamel bonding, and habit fixes for cold, sweet, or brushing sensitivity.',
      },
      {
        name: 'Dry Mouth Management',
        description:
          'Saliva-supportive hydration routines, xylitol strategies, and medication side-effect mitigation.',
      },
      {
        name: 'Enamel Protection',
        description:
          'Low-abrasion toothpaste guidance, acid buffering after coffee or citrus, and nightguard protection.',
      },
      {
        name: 'Oral Hygiene Consultation',
        description:
          'Personalized hands-on selection of soft brushes, water flossers, interdental brushes, and tongue tools.',
      },
      {
        name: 'Nutritional Guidance for Oral Health',
        description:
          'Practical mealtime spacing and enamel-friendly snack strategies reducing daily acid attacks.',
      },
      {
        name: 'Preventive Oral Health Education',
        description:
          'Clear, honest guides helping patients separate evidence-backed habits from social-media fads.',
      },
    ],
    clinicalApproach: [
      'Addresses underlying clinical causes before recommending supportive home routines.',
      'Protects both natural tooth enamel and delicate porcelain veneer margins from harsh abrasives.',
    ],
    faqs: [
      {
        question: 'Why does dry mouth raise cavity and bad breath risk?',
        answer:
          'Saliva washes away food debris and buffers plaque acids; when saliva drops, odor bacteria and enamel demineralization accelerate.',
      },
    ],
  },
  {
    slug: 'dental-health-nutrition',
    href: '/services/dental-health-nutrition',
    title: 'Dental Health & Nutrition',
    shortLabel: 'Dental Health & Nutrition',
    subtitle: 'Micronutrients, Microbiome & Evidence-Based Guidance',
    iconClass: 'fa fa-apple',
    metaTitle: 'Dental Health & Nutrition Education | Dr. Guerra',
    metaDescription:
      'Vitamins and minerals for dental health, calcium and vitamin D, gum nutrition, oral probiotics education, supplement safety & research.',
    keywords: [
      'dental health nutrition',
      'vitamins for teeth and gums',
      'oral probiotics education',
      'supplement safety research',
    ],
    heroHeadline: 'How Nutrition & Oral Microbiome Science Support Healthy Smiles',
    heroSummary:
      'Clinician-reviewed education on the nutrients that fortify jawbone and enamel, anti-inflammatory nutrition for gum tissue, and honest evaluation of oral probiotic supplements.',
    serviceType: 'Dental Nutrition and Preventive Education',
    treatments: [
      {
        name: 'Vitamins & Minerals for Dental Health',
        description:
          'Overview of vitamin C, vitamin K2, phosphorus, and trace minerals supporting collagen and tooth structure.',
      },
      {
        name: 'Calcium and Vitamin D for Teeth',
        description:
          'Understanding dietary calcium absorption and vitamin D pathways essential for alveolar bone density.',
      },
      {
        name: 'Nutrition for Healthy Gums',
        description:
          'Whole-food nutrient patterns and blood-sugar balance supporting calm periodontal tissue.',
      },
      {
        name: 'Foods That Support Oral Health',
        description:
          'Crunchy fibrous vegetables, dairy buffers, and xylitol habits that stimulate protective saliva flow.',
      },
      {
        name: 'Oral Probiotics Education',
        description:
          'How beneficial strains like Lactobacillus reuteri and S. salivarius interact with oral biofilm.',
      },
      {
        name: 'Supplement Safety & Research',
        description:
          'Transparent safety checks covering label verification, allergies, medications, and realistic timelines.',
      },
      {
        name: 'Evidence-Based Oral Health Recommendations',
        description:
          'Pairing nutrition and supplements properly alongside brushing, flossing, and clinical dental checkups.',
      },
    ],
    clinicalApproach: [
      'Distinguishes food-first micronutrient foundations from optional dietary supplements.',
      'Reviews peer-reviewed PubMed and NIH literature without overstated marketing claims.',
    ],
    faqs: [
      {
        question: 'Can vitamins or oral probiotics reverse an existing deep cavity?',
        answer:
          'No. Once decay creates a physical cavity through dentin, only a clinical restoration fixes it; nutrition and hygiene protect surrounding teeth.',
      },
    ],
  },
  {
    slug: 'dental-products-reviews',
    href: '/services/dental-products-reviews',
    title: 'Dental Products & Reviews',
    shortLabel: 'Dental Products & Reviews',
    subtitle: 'Independent Dentist Reviews & Product Comparisons',
    iconClass: 'fa fa-star',
    metaTitle: 'Dental Products & Supplement Reviews | Dr. Guerra',
    metaDescription:
      'Dentist-evaluated oral probiotic, supplement, toothpaste, mouthwash, electric toothbrush, water flosser, and whitening product comparisons.',
    keywords: [
      'dental product reviews',
      'oral probiotic reviews',
      'dental supplement reviews',
      'toothpaste mouthwash comparisons',
    ],
    heroHeadline: 'Honest Clinician Reviews Before You Spend on Oral Care Products',
    heroSummary:
      'Independent dentist evaluations of oral probiotics, dental supplements, daily tools, and whitening formulas—highlighting ingredient facts, safety around porcelain veneers, and real value.',
    serviceType: 'Dental Product Education and Reviews',
    ctaLabel: 'Browse All Product Reviews',
    ctaHref: '/reviews',
    treatments: [
      {
        name: 'Electric Toothbrush Reviews',
        description:
          'Evaluating pressure sensors, soft bristle density, and oscillating vs. sonic cleaning around veneers.',
      },
      {
        name: 'Water Flosser Reviews',
        description:
          'Comparing tip styles and adjustable pressure settings for bridges, implants, and tight gumlines.',
      },
      {
        name: 'Toothpaste Comparisons',
        description:
          'Checking fluoride concentration, low-RDA abrasiveness scores, and desensitizing active ingredients.',
      },
      {
        name: 'Mouthwash Reviews',
        description:
          'Separating alcohol-free daily fresh rinses from therapeutic rinses and timing them around probiotics.',
      },
      {
        name: 'Oral Probiotic Reviews',
        description:
          'In-depth clinical evaluations of ProDentim, ProvaDent, and DentaBiome strain transparency and dosing.',
        href: '/reviews/prodentim-reviews',
      },
      {
        name: 'Dental Supplement Reviews',
        description:
          'Full breakdowns of ingredients, daily cost per serving, and 60-day refund terms on trending supplements.',
        href: '/reviews',
      },
      {
        name: 'Teeth Whitening Product Reviews',
        description:
          'Safety assessments of whitening strips, LED kits, and non-abrasive brightening vs. harsh charcoal scrubs.',
      },
      {
        name: 'Dental Care Product Comparisons',
        description:
          'Side-by-side comparisons helping patients match products safely to natural teeth or ceramic restorations.',
        href: '/reviews/dentabiome-reviews',
      },
    ],
    clinicalApproach: [
      'Every formula is checked against veneer glaze safety, enamel abrasion, and peer-reviewed ingredient science.',
      'Links connect directly to full in-depth clinician reviews including ProDentim, DentaBiome, and ProvaDent.',
    ],
    faqs: [
      {
        question: 'Where can I read your complete oral supplement reviews?',
        answer:
          'Visit our Dental Reviews Hub for complete evaluations of ProDentim, DentaBiome, and ProvaDent including ingredient breakdowns and veneer safety.',
      },
    ],
  },
];

export const additionalServiceCategories = dentalServiceCategories.filter(
  (c) => !c.hasDedicatedStaticPage
);

export function getServiceCategoryBySlug(slug: string): DentalServiceCategory | undefined {
  return additionalServiceCategories.find((c) => c.slug === slug);
}
