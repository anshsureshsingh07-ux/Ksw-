import {
  StudyResource,
  Quiz,
  YouTubeVideo,
  SystemSettings,
  Testimonial,
  Worksheet,
  QuestionBankItem,
  Announcement,
  ActivityLog,
  StorageFile,
} from '../types';

export const INITIAL_SETTINGS: SystemSettings = {
  upiId: 'krishnastudywallah@oksbi',
  payeeName: 'KRISHNA STUDY WALLAH OFFICIAL',
  upiAccountName: 'Krishna Study Wallah (SBI Official Merchant)',
  qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=upi://pay?pa=krishnastudywallah@oksbi&pn=KRISHNA%20STUDY%20WALLAH&cu=INR',
  qrLastUpdated: new Date().toISOString(),
  qrUpdatedBy: 'Ansh Singh (Primary Admin)',
  verificationNotice: 'Payments are manually verified through KSW MPA (Manual Payment Approval). Verification usually takes 1 to 24 hours. Once verified, your membership will be automatically activated.',
  planPrices: {
    basic: 29,
    pro: 50,
    elite: 150,
  },
  planBenefits: {
    basic: [
      'Class 9 & 10 Handwritten Notes (All Chapters)',
      'NCERT Line-by-Line Highlighted Formula Sheets',
      'Chapter-wise Important Question Banks',
      'Standard Practice Worksheets with Solution Keys',
      'Instant Web Reading & PDF Downloads',
    ],
    pro: [
      'Everything in BASIC Plan',
      'Exemplar + Reference Book PDF Collections (RD/RS/Lakhmir)',
      'Chapter-wise Mock Tests & Quizzes with Analytics',
      'Board Exam PYQ Solutions (Last 10 Years)',
      'Fast-track Revision Mind Maps & Cheat Sheets',
    ],
    elite: [
      'Everything in PRO Plan',
      '1-on-1 Academic Doubt Support via Telegram/WhatsApp',
      'Customized Weekly Study & Time Table Planner',
      'Exclusive Board Paper Prediction Series',
      'Elite Scholar Badge & Priority Resource Access',
      'Direct Guidance from KSW Mentor Team',
    ],
  },
  announcement: {
    enabled: true,
    text: '🚀 Special Board Revision Pack 2026-27 is now live in the Pro & Elite Hub! Complete your revision with topper notes.',
    link: '/study-hub',
  },
  telegramSupportUrl: 'https://t.me/KrishnaStudyWallahOfficial',
  whatsappSupportNumber: '+91 98765 43210',
  officialChannelUrl: 'https://youtube.com/@KRISHNASTUDYWALLAH',
  channelSubscriberCount: '10K+ Learners & Growing 🚀',
  festivalOffers: [
    {
      id: 'offer-ganesh-2026',
      title: 'Ganesh Chaturthi Special Offer',
      subtitle: 'Flat 42% OFF on KSW Pro Membership',
      plan: 'pro',
      originalPrice: 50,
      offerPrice: 29,
      startDate: '2026-08-20',
      endDate: '2026-09-10',
      isActive: true,
      description: 'Get complete access to all Class 10 Pro reference books, practice tests, and handwritten notes for just ₹29/month!',
      badgeText: 'FESTIVAL SPECIAL 🪔',
    },
  ],
  diwaliFreeMode: {
    enabled: false,
    startDate: '2026-10-25',
    endDate: '2026-11-05',
    bannerText: '🪔 DIWALI FREE LEARNING FESTIVAL IS LIVE! All Premium Handwritten Notes, Worksheets & Tests are 100% FREE for all students!',
  },
  homepageCms: {
    heroHeading: 'Master Class 9 & 10 Boards with Top Handwritten Notes & Tests',
    tagline: 'Simple. Affordable. Topper-Verified Study Material for CBSE & State Boards.',
    heroDescription: 'Join 10,000+ students studying smarter with color-coded handwritten notes, high-yield worksheets, and structured video lectures.',
    youtubeSubscribersMilestone: '10,000+ Active Learners',
    primaryBtnText: 'Explore Study Hub',
    secondaryBtnText: 'Get Membership (From ₹29/mo)',
    featuredResourceIds: ['res-sci-01', 'res-math-01', 'res-sst-01'],
    featuredVideoIds: ['yt-1', 'yt-2', 'yt-3'],
    promoBannerText: '🔥 New Class 10 Science Life Processes Diagram Pack is out!',
    promoBannerLink: '/study-hub',
    promoBannerActive: true,
  },
  seoSettings: {
    siteTitle: 'Krishna Study Wallah (KSW) — Free & Premium Notes for Class 9, 10 & 11',
    metaDescription: 'Krishna Study Wallah provides top-quality handwritten notes, worksheets, MCQ tests, and video lectures for Class 9, 10, and 11 CBSE and State Board students.',
    keywords: 'Krishna Study Wallah, KSW, Class 10 Handwritten Notes, Class 10 Science Notes, CBSE Class 10 Important Questions, Maths Formula Sheet, KSW Pro Membership, MPA Payment',
    ogTitle: 'Krishna Study Wallah — Empowering Every Student to Score 95%+',
    ogDescription: 'Instant access to chapter-wise handwritten notes, formula cheat sheets, worksheets, and tests starting at just ₹29/month.',
    ogImage: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?w=1200&auto=format&fit=crop&q=80',
    twitterCardImage: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?w=1200&auto=format&fit=crop&q=80',
    canonicalUrl: 'https://krishnastudywallah.com',
    robotsTxtContent: 'User-agent: *\nAllow: /\nDisallow: /api/admin\nDisallow: /admin\nSitemap: https://krishnastudywallah.com/sitemap.xml',
    structuredDataType: 'EducationalOrganization',
  },
  designSettings: {
    logoText: 'KRISHNA STUDY WALLAH',
    tagline: 'Ghar Ghar Shiksha, Har Chatra Topper',
    logoUrl: '',
    faviconUrl: '',
    heroImageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80',
    primaryColorHex: '#2563EB',
    accentStyle: 'indigo-blue',
    footerAboutText: 'Krishna Study Wallah (KSW) is dedicated to providing high-quality, conceptual, and affordable education materials to every student across India.',
    copyrightText: '© 2026 Krishna Study Wallah. All rights reserved. Dedicated to Student Excellence.',
  },
  maintenanceMode: {
    enabled: false,
    title: 'KSW is getting a little upgrade. 🛠️',
    message: 'We are performing scheduled maintenance and server upgrades to make your study experience even faster. We will be back online shortly!',
    estimatedBackTime: '15 Minutes',
  },
};

export const INITIAL_WORKSHEETS: Worksheet[] = [
  {
    id: 'ws-sci-01',
    title: 'Class 10 Science: Chemical Reactions & Balancing Master Worksheet',
    classGrade: 'Class 10',
    subject: 'Science',
    chapter: 'Chemical Reactions & Equations',
    difficulty: 'Medium',
    worksheetType: 'Practice',
    fileSize: '2.1 MB',
    accessLevel: 'free',
    status: 'Published',
    downloadsCount: 840,
    worksheetPdfUrl: 'https://example.com/worksheets/class10-chem-reactions.pdf',
    answerKeyPdfUrl: 'https://example.com/worksheets/class10-chem-reactions-answers.pdf',
    solutionPdfUrl: 'https://example.com/worksheets/class10-chem-reactions-step-solutions.pdf',
    createdAt: '2026-08-10',
  },
  {
    id: 'ws-math-01',
    title: 'Class 10 Maths: Quadratic Equations Board Exam Standard Problems',
    classGrade: 'Class 10',
    subject: 'Mathematics',
    chapter: 'Quadratic Equations',
    difficulty: 'Hard',
    worksheetType: 'Board Preparation',
    fileSize: '3.4 MB',
    accessLevel: 'basic',
    status: 'Published',
    downloadsCount: 1250,
    worksheetPdfUrl: 'https://example.com/worksheets/class10-math-quadratic.pdf',
    answerKeyPdfUrl: 'https://example.com/worksheets/class10-math-quadratic-key.pdf',
    createdAt: '2026-08-12',
  },
  {
    id: 'ws-sst-01',
    title: 'Class 10 SST: Rise of Nationalism in Europe Timeline & Map Worksheet',
    classGrade: 'Class 10',
    subject: 'Social Science',
    chapter: 'The Rise of Nationalism in Europe',
    difficulty: 'Medium',
    worksheetType: 'Revision',
    fileSize: '1.8 MB',
    accessLevel: 'pro',
    status: 'Published',
    downloadsCount: 920,
    worksheetPdfUrl: 'https://example.com/worksheets/class10-sst-nationalism.pdf',
    createdAt: '2026-08-14',
  },
];

export const INITIAL_QUESTION_BANK: QuestionBankItem[] = [
  {
    id: 'qb-1',
    question: 'Why does the colour of copper sulphate solution change when an iron nail is dipped in it?',
    questionType: 'Short Answer',
    correctAnswer: 'Iron is more reactive than copper, displacing copper from copper sulphate to form pale green iron(II) sulphate (FeSO4) and reddish-brown copper deposit.',
    explanation: 'Fe(s) + CuSO4(aq) [Blue] -> FeSO4(aq) [Pale Green] + Cu(s) [Brown deposit]. Displacement reaction occurs based on the reactivity series.',
    marks: 2,
    difficulty: 'Easy',
    classGrade: 'Class 10',
    subject: 'Science',
    chapter: 'Chemical Reactions and Equations',
    accessLevel: 'free',
    createdAt: '2026-08-01',
  },
  {
    id: 'qb-2',
    question: 'Which gas is evolved when zinc granules react with dilute sulphuric acid? How is its presence detected?',
    questionType: 'Short Answer',
    correctAnswer: 'Hydrogen gas (H2). It is detected by bringing a burning matchstick or candle near the test tube mouth; it burns with a characteristic "pop" sound.',
    explanation: 'Zn + H2SO4 -> ZnSO4 + H2(g) ^. Pop sound test is definitive for H2.',
    marks: 2,
    difficulty: 'Easy',
    classGrade: 'Class 10',
    subject: 'Science',
    chapter: 'Acids, Bases and Salts',
    accessLevel: 'basic',
    createdAt: '2026-08-02',
  },
  {
    id: 'qb-3',
    question: 'Assertion (A): The balancing of chemical equations is based on the law of conservation of mass.\nReason (R): Total mass of reactants in a chemical reaction is always equal to total mass of products.',
    questionType: 'Assertion & Reason',
    options: [
      'Both A and R are true and R is the correct explanation of A',
      'Both A and R are true but R is NOT the correct explanation of A',
      'A is true but R is false',
      'A is false but R is true',
    ],
    correctAnswer: 'Both A and R are true and R is the correct explanation of A',
    explanation: 'Mass can neither be created nor destroyed in a chemical reaction; hence atom counts on both sides must remain equal.',
    marks: 1,
    difficulty: 'Medium',
    classGrade: 'Class 10',
    subject: 'Science',
    chapter: 'Chemical Reactions and Equations',
    accessLevel: 'basic',
    createdAt: '2026-08-05',
  },
  {
    id: 'qb-4',
    question: 'Find the discriminant of the quadratic equation 2x² - 4x + 3 = 0 and hence find the nature of its roots.',
    questionType: 'Short Answer',
    correctAnswer: 'D = b² - 4ac = (-4)² - 4(2)(3) = 16 - 24 = -8. Since D < 0, the equation has no real roots (complex/imaginary roots).',
    explanation: 'For ax² + bx + c = 0, D = b² - 4ac. If D > 0 (two distinct real roots), D = 0 (two equal real roots), D < 0 (no real roots).',
    marks: 3,
    difficulty: 'Medium',
    classGrade: 'Class 10',
    subject: 'Mathematics',
    chapter: 'Quadratic Equations',
    accessLevel: 'pro',
    createdAt: '2026-08-08',
  },
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: '📢 Class 10 Science Board PYQ 10-Year Compilation Released!',
    message: 'All Pro and Elite members can now access the 2016-2026 solved board question bank with chapter-wise marks distribution in the Study Hub.',
    priority: 'high',
    type: 'New Notes',
    status: 'Published',
    link: '/study-hub',
    startDate: '2026-08-20',
    createdAt: '2026-08-20',
  },
  {
    id: 'ann-2',
    title: '🪔 Ganesh Chaturthi Discount: Pro Plan at just ₹29!',
    message: 'Celebrate Ganesh Chaturthi with KSW! Get 1-Month Pro Membership for ₹29 instead of ₹50. Offer valid till Sep 10.',
    priority: 'urgent',
    type: 'Festival',
    status: 'Published',
    link: '/membership',
    startDate: '2026-08-22',
    endDate: '2026-09-10',
    createdAt: '2026-08-22',
  },
  {
    id: 'ann-3',
    title: '🎥 New Video Series: Quick 5-Min Chemistry Revision',
    message: 'Watch our new animated revision clips on the YouTube section and test your understanding with instant quizzes.',
    priority: 'medium',
    type: 'New Video',
    status: 'Published',
    link: '/youtube',
    startDate: '2026-08-15',
    createdAt: '2026-08-15',
  },
];

export const INITIAL_ACTIVITY_LOGS: ActivityLog[] = [
  {
    id: 'log-1',
    adminName: 'Ansh Singh',
    adminEmail: 'anshsureshsingh07@gmail.com',
    adminRole: 'ADMIN',
    action: 'Payment Verified & Approved',
    category: 'payments',
    details: 'Verified SBI bank transaction ₹50 (UTR: 423456789012) for Sneha Patel. Activated Pro Membership for 30 days.',
    targetId: 'pay-demo-01',
    timestamp: new Date(Date.now() - 5 * 86400000).toISOString(),
    ip: '103.21.244.18',
  },
  {
    id: 'log-2',
    adminName: 'Ansh Singh',
    adminEmail: 'anshsureshsingh07@gmail.com',
    adminRole: 'ADMIN',
    action: 'Study Resource Published',
    category: 'resources',
    details: 'Published handwritten notes "Class 10 Science: Chemical Reactions & Equations (Color-Coded)" with Basic access.',
    targetId: 'res-sci-01',
    timestamp: new Date(Date.now() - 4 * 86400000).toISOString(),
    ip: '103.21.244.18',
  },
  {
    id: 'log-3',
    adminName: 'Ansh Singh',
    adminEmail: 'anshsureshsingh07@gmail.com',
    adminRole: 'ADMIN',
    action: 'UPI & QR Code Updated',
    category: 'settings',
    details: 'Configured verified merchant UPI ID: krishnastudywallah@oksbi and verified QR generator.',
    targetId: 'settings-qr',
    timestamp: new Date(Date.now() - 3 * 86400000).toISOString(),
    ip: '103.21.244.18',
  },
  {
    id: 'log-4',
    adminName: 'Ansh Singh',
    adminEmail: 'anshsureshsingh07@gmail.com',
    adminRole: 'ADMIN',
    action: 'Festival Offer Created',
    category: 'festival',
    details: 'Created Ganesh Chaturthi 2026 Promotional Campaign (Pro plan ₹50 -> ₹29).',
    targetId: 'offer-ganesh-2026',
    timestamp: new Date(Date.now() - 2 * 86400000).toISOString(),
    ip: '103.21.244.18',
  },
  {
    id: 'log-5',
    adminName: 'Ansh Singh',
    adminEmail: 'anshsureshsingh07@gmail.com',
    adminRole: 'ADMIN',
    action: 'Brainrot Mode Safety Rules Configured',
    category: 'brainrot',
    details: 'Updated safe roast message library and verified study-first educational boundaries.',
    targetId: 'brainrot-settings',
    timestamp: new Date(Date.now() - 1 * 86400000).toISOString(),
    ip: '103.21.244.18',
  },
];

export const INITIAL_STORAGE_FILES: StorageFile[] = [
  {
    id: 'file-1',
    name: 'class10-science-ch1-handwritten-notes.pdf',
    fileType: 'application/pdf',
    size: '4.8 MB',
    uploadDate: '2026-08-15',
    resourceCategory: 'Handwritten Notes',
    accessLevel: 'basic',
    url: 'https://krishnastudywallah.storage/pdf/class10-science-ch1.pdf',
    storagePath: 'resources/notes/class10-science-ch1.pdf',
  },
  {
    id: 'file-2',
    name: 'class10-maths-top-50-board-questions.pdf',
    fileType: 'application/pdf',
    size: '6.2 MB',
    uploadDate: '2026-08-14',
    resourceCategory: 'Question Bank',
    accessLevel: 'basic',
    url: 'https://krishnastudywallah.storage/pdf/class10-maths-50q.pdf',
    storagePath: 'resources/questions/class10-maths-50q.pdf',
  },
  {
    id: 'file-3',
    name: 'class10-science-lakhmir-singh-solutions.pdf',
    fileType: 'application/pdf',
    size: '12.8 MB',
    uploadDate: '2026-08-12',
    resourceCategory: 'Pro Reference Books',
    accessLevel: 'pro',
    url: 'https://krishnastudywallah.storage/pdf/class10-lakhmir-ref.pdf',
    storagePath: 'resources/pro/class10-lakhmir-ref.pdf',
  },
  {
    id: 'file-4',
    name: 'ksw-official-merchant-qr.png',
    fileType: 'image/png',
    size: '180 KB',
    uploadDate: '2026-08-20',
    resourceCategory: 'Payment Settings',
    accessLevel: 'free',
    url: 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=upi://pay?pa=krishnastudywallah@oksbi&pn=KRISHNA%20STUDY%20WALLAH&cu=INR',
    storagePath: 'system/qr/ksw-qr.png',
  },
];


export const INITIAL_RESOURCES: StudyResource[] = [
  {
    id: 'res-sci-01',
    title: 'Class 10 Science: Complete Chemical Reactions & Equations (Handwritten Notes)',
    description: 'Crisp, color-coded handwritten notes covering balanced equations, types of reactions, oxidation-reduction, corrosion and rancidity with NCERT highlights.',
    subject: 'Science',
    category: 'handwritten_notes',
    accessLevel: 'basic',
    fileSize: '4.8 MB',
    pagesCount: 14,
    downloadsCount: 1420,
    isFeatured: true,
    previewContent: `✨ CHAPTER 1: CHEMICAL REACTIONS & EQUATIONS
1. Chemical Reaction: A process in which one or more substances undergo chemical change to form new substances with totally different properties.
   • Characteristics: Change in state, Change in colour, Evolution of gas, Change in temperature, Formation of precipitate.

2. Balancing Chemical Equations (Hit & Trial Method):
   • Law of Conservation of Mass: Mass can neither be created nor destroyed in a chemical reaction.
   • Example: 3Fe(s) + 4H₂O(g) → Fe₃O₄(s) + 4H₂(g)

3. Types of Chemical Reactions:
   a) Combination: A + B → AB [e.g., CaO + H₂O → Ca(OH)₂ + Heat]
   b) Decomposition: AB → A + B [Thermal, Electrolytic, Photolytic]
   c) Displacement: A + BC → AC + B [Zn + CuSO₄ → ZnSO₄ + Cu]
   d) Double Displacement: AB + CD → AD + CB [Na₂SO₄ + BaCl₂ → BaSO₄↓ + 2NaCl]
   e) Redox Reactions: Simultaneous Oxidation & Reduction.`,
    fullContent: `✨ COMPLETE CHAPTER NOTES & FORMULAE - CLASS 10 SCIENCE
CHAPTER 1: CHEMICAL REACTIONS & EQUATIONS

1. EVIDENCE OF CHEMICAL CHANGE:
- Change in temperature (Exothermic vs Endothermic reactions)
- Evolution of gas (H₂ gas burns with pop sound; CO₂ turns lime water milky)
- Formation of precipitate (e.g., Yellow precipitate of PbI₂ formed when Lead Nitrate reacts with Potassium Iodide)

2. THERMAL DECOMPOSITION EXAMPLES:
- 2FeSO₄(s) --[Heat]--> Fe₂O₃(s) + SO₂(g) + SO₃(g) (Green crystals turn brown, pungent sulfur smell)
- 2Pb(NO₃)₂(s) --[Heat]--> 2PbO(s) + 4NO₂(g) + O₂(g) (Brown fumes of NO₂ gas)
- CaCO₃(s) --[Heat]--> CaO(s) + CO₂(g) (Used in manufacturing of cement)

3. PHOTOLYTIC DECOMPOSITION (BLACK & WHITE PHOTOGRAPHY):
- 2AgCl(s) --[Sunlight]--> 2Ag(s) + Cl₂(g) (White turns Grey)
- 2AgBr(s) --[Sunlight]--> 2Ag(s) + Br₂(g)

4. REDOX REACTIONS:
- Oxidation: Gain of Oxygen or Loss of Hydrogen
- Reduction: Loss of Oxygen or Gain of Hydrogen
- Reducing Agent: Substance which gets oxidized
- Oxidizing Agent: Substance which gets reduced
Example: CuO + H₂ --[Heat]--> Cu + H₂O
CuO is reduced to Cu; H₂ is oxidized to H₂O.

5. CORROSION & RANCIDITY:
- Rusting of Iron: 4Fe + 3O₂ + 2xH₂O → 2Fe₂O₃·xH₂O (Hydrated ferric oxide)
- Prevention: Galvanization, painting, greasing, alloying.
- Rancidity: Oxidation of fats and oils resulting in bad smell and taste.
- Prevention: Flushing with Nitrogen gas, refrigeration, airtight containers, antioxidants (BHA, BHT).`,
    createdAt: '2026-08-15',
  },
  {
    id: 'res-math-01',
    title: 'Class 10 Mathematics: 50 Most Repeated Board Exam Questions with Step-by-Step Marking',
    description: 'Curated collection of 50 guaranteed high-weightage questions from Real Numbers, Polynomials, Quadratic Equations, Arithmetic Progressions, and Trigonometry.',
    subject: 'Mathematics',
    category: 'questions',
    accessLevel: 'basic',
    fileSize: '6.2 MB',
    pagesCount: 28,
    downloadsCount: 2310,
    isFeatured: true,
    previewContent: `📌 TOP 50 REPEATED MATHEMATICS BOARD QUESTIONS:
Q1. Prove that √5 is an irrational number. [Standard 3 Marks Question]
Q2. Find the roots of the quadratic equation 2x² - 7x + 3 = 0 using the quadratic formula.
Q3. Find the 20th term from the end of the A.P.: 3, 8, 13, ..., 253.
Q4. Prove that: (sin θ - 2sin³θ) / (2cos³θ - cos θ) = tan θ.`,
    fullContent: `📌 EXHAUSTIVE STEP-BY-STEP BOARD SOLUTION GUIDE
Q1. PROOF THAT √5 IS IRRATIONAL:
Let us assume to the contrary that √5 is rational.
Then, √5 = a/b, where a and b are co-prime integers and b ≠ 0.
Squaring both sides:
5 = a² / b²  =>  5b² = a²  --- (1)
This implies 5 divides a². Therefore, 5 divides a (by Theorem).
So, let a = 5c for some integer c.
Substitute in (1):
5b² = (5c)²  => 5b² = 25c² => b² = 5c²  --- (2)
This implies 5 divides b². Therefore, 5 divides b.
From (1) and (2), 5 is a common factor of both a and b.
This contradicts the fact that a and b are co-prime.
Hence, our assumption is false and √5 is irrational. [Proved - 3/3 Marks]

Q2. AP 20TH TERM FROM THE END:
Given AP: 3, 8, 13, ..., 253.
Reverse the AP: 253, 248, 243, ..., 3
First term (a') = 253
Common difference (d') = 248 - 253 = -5
n = 20
a₂₀ = a' + (n - 1)d'
a₂₀ = 253 + (19)(-5) = 253 - 95 = 158.
The 20th term from the end is 158.

Q3. TRIGONOMETRY IDENTITY:
LHS = (sin θ - 2sin³θ) / (2cos³θ - cos θ)
    = [sin θ(1 - 2sin²θ)] / [cos θ(2cos²θ - 1)]
    = tan θ · [(1 - 2(1 - cos²θ)) / (2cos²θ - 1)]
    = tan θ · [(1 - 2 + 2cos²θ) / (2cos²θ - 1)]
    = tan θ · [(2cos²θ - 1) / (2cos²θ - 1)]
    = tan θ = RHS. [Proved]`,
    createdAt: '2026-08-10',
  },
  {
    id: 'res-sci-02',
    title: 'Electricity & Magnetic Effects of Electric Current (Pro Reference Booklet)',
    description: 'In-depth conceptual diagrams, Ohm’s law numericals, Fleming’s Left Hand Rule, right hand thumb rule, solenoid magnetic field lines and AC/DC generator principles.',
    subject: 'Science',
    category: 'pdf',
    accessLevel: 'pro',
    fileSize: '8.5 MB',
    pagesCount: 36,
    downloadsCount: 980,
    isFeatured: true,
    previewContent: `⚡ CHAPTER: ELECTRICITY & MAGNETIC EFFECTS
• Ohm's Law: V = IR at constant temperature.
• Resistance: R = ρ(L/A), where ρ is resistivity.
• Series Combination: R_eq = R₁ + R₂ + R₃ (Current same, Voltage divides)
• Parallel Combination: 1/R_eq = 1/R₁ + 1/R₂ + 1/R₃ (Voltage same, Current divides)
• Joule's Heating: H = I²Rt = VIt = (V²/R)t
• Magnetic Field around a Straight Wire: Concentric circles given by Maxwell's Right Hand Thumb Rule.`,
    fullContent: `⚡ PREMIUM REFERENCE GUIDE - ELECTRICITY & MAGNETISM

1. IMPORTANT NUMERICAL SHORTCUTS:
- Power: P = VI = I²R = V²/R
- Commercial unit of Energy: 1 kWh = 1 Unit = 3.6 × 10⁶ Joules.
- Resistance of Ammeter is ideally zero (connected in series).
- Resistance of Voltmeter is ideally infinite (connected in parallel).

2. MAGNETIC EFFECTS:
- Properties of Magnetic Field Lines:
  * Emerge from North pole and enter South pole outside magnet.
  * Inside magnet, direction is from South to North (continuous closed loops).
  * Field lines never intersect each other (at intersection point, compass would show two directions, which is impossible).
  * Relative strength is shown by the degree of closeness of lines.

3. ELECTROMAGNETIC DEVICES:
- Solenoid: Long coil of many circular turns of insulated copper wire. Acts like a bar magnet. Field inside is uniform.
- Fleming's Left Hand Rule (Motor Rule):
  * Thumb: Motion / Force (F)
  * Forefinger: Magnetic Field (B)
  * Middle finger: Current (I) (FBI rule)
- Domestic Circuits:
  * Live wire (Red/Brown), Neutral wire (Black/Blue), Earth wire (Green/Yellow).
  * Voltage in India: 220 V, Frequency: 50 Hz.
  * Fuse wire: Low melting point, high resistance. Always connected in LIVE wire in series.`,
    createdAt: '2026-08-18',
  },
  {
    id: 'res-math-02',
    title: 'Triangles & Coordinate Geometry: High Difficulty Theorem Masterclass (Elite)',
    description: 'Advanced proof breakdowns for Basic Proportionality Theorem (BPT/Thales), criteria of similarity, section formula derivations and centroid applications with doubt hotline tips.',
    subject: 'Mathematics',
    category: 'test',
    accessLevel: 'elite',
    fileSize: '12.1 MB',
    pagesCount: 42,
    downloadsCount: 560,
    isFeatured: true,
    previewContent: `📐 ELITE MASTERY: GEOMETRY & COORDINATE GEOMETRY
• Basic Proportionality Theorem (Thales): If a line is drawn parallel to one side of a triangle intersecting other two sides, it divides them in the same ratio.
• Criteria of Similarity: AAA, SSS, SAS.
• Section Formula: P(x, y) = ((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n))
• Midpoint Formula: ((x₁ + x₂)/2, (y₁ + y₂)/2)`,
    fullContent: `📐 ELITE MODULE: COMPLETE THEOREM RIGOR & HIGH-TIER QUESTIONS

1. THALES THEOREM (BPT) FORMAL PROOF:
Given: ΔABC, line DE || BC intersecting AB at D and AC at E.
To Prove: AD/DB = AE/EC
Construction: Join BE and CD. Draw DM ⊥ AC and EN ⊥ AB.
Proof:
Area(ΔADE) = 1/2 × base × height = 1/2 × AD × EN
Area(ΔBDE) = 1/2 × DB × EN
=> Area(ΔADE) / Area(ΔBDE) = AD / DB  --- (1)

Similarly:
Area(ΔADE) = 1/2 × AE × DM
Area(ΔCDE) = 1/2 × EC × DM
=> Area(ΔADE) / Area(ΔCDE) = AE / EC  --- (2)

Note that ΔBDE and ΔCDE are on the same base DE and between the same parallel lines DE and BC.
=> Area(ΔBDE) = Area(ΔCDE)  --- (3)
From (1), (2), and (3):
AD/DB = AE/EC. Hence Proved!

2. TOP HOTS (HIGHER ORDER THINKING SKILLS) QUESTIONS:
- Finding the ratio in which the line 2x + y - 4 = 0 divides the line segment joining A(2, -2) and B(3, 7).
- In a right-angled triangle ABC right angled at B, if D and E are points on sides AB and BC, prove that AE² + CD² = AC² + DE².`,
    createdAt: '2026-08-20',
  },
  {
    id: 'res-sst-01',
    title: 'Class 10 Social Science: Complete History Timelines & Map Work 2026',
    description: 'Nationalism in India, Rise of Nationalism in Europe, Major Dams, Soil Types, Nuclear Power Plants and Congress Sessions pinpointed on High-Res maps.',
    subject: 'Social Science',
    category: 'revision',
    accessLevel: 'free',
    fileSize: '5.1 MB',
    pagesCount: 18,
    downloadsCount: 4200,
    isFeatured: true,
    previewContent: `🗺️ SOCIAL SCIENCE RAPID REVISION & MAP LOCATIONS
1. Nationalism in India Key Dates:
• 1915: Gandhiji returns to India from South Africa
• 1917: Champaran Satyagraha (Indigo farmers, Bihar)
• 1918: Kheda Satyagraha (Peasants) & Ahmedabad Cotton Mill Workers
• 13 April 1919: Jallianwala Bagh Massacre in Amritsar
• 1920: Non-Cooperation Khilafat Movement launched
• Feb 1922: Chauri Chaura Incident (NCM called off)
• 1928: Simon Commission arrives in India
• 12 March 1930: Dandi Salt March begins
• 1931: Gandhi-Irwin Pact`,
    fullContent: `🗺️ COMPLETE SST RAPID MAP & TIMELINE GUIDE
1. CONGRESS SESSIONS:
- Sept 1920: Calcutta (Proposal for NCM)
- Dec 1920: Nagpur (NCM adopted)
- 1927: Madras (Boycott of Simon Commission)
- Dec 1929: Lahore (Purna Swaraj under Jawaharlal Nehru)

2. IMPORTANT DAMS ON MAP:
- Salal Dam: Chenab River, Jammu & Kashmir
- Bhakra Nangal: Sutlej River, Himachal/Punjab
- Tehri Dam: Bhagirathi River, Uttarakhand (Highest Dam)
- Rana Pratap Sagar: Chambal River, Rajasthan
- Sardar Sarovar: Narmada River, Gujarat
- Hirakud Dam: Mahanadi River, Odisha (Longest Dam)
- Nagarjuna Sagar: Krishna River, Telangana/Andhra
- Tungabhadra: Tungabhadra River, Karnataka

3. MAJOR SOIL TYPES OF INDIA:
- Alluvial Soil: Northern plains, highly fertile (Khadar - new, Bangar - old). Rich in potash, phosphoric acid.
- Black Soil (Regur): Deccan trap, ideal for Cotton cultivation, high water-retaining capacity.
- Red and Yellow Soil: Low rainfall areas of eastern and southern Deccan, iron diffusion gives red color.
- Laterite Soil: High temperature & heavy rainfall areas, leaching, good for Cashew nuts & Tea with manure.`,
    createdAt: '2026-08-01',
  },
  {
    id: 'res-eng-01',
    title: 'English Grammar & Writing Master Booklet: Formal Letters, Analytical Paragraphs & Tenses',
    description: 'Format rules, sample 100/100 scoring letters to editor, complaint letters, analytical paragraph templates, error correction rules and voice-speech drills.',
    subject: 'English',
    category: 'notes',
    accessLevel: 'free',
    fileSize: '3.9 MB',
    pagesCount: 16,
    downloadsCount: 3800,
    isFeatured: false,
    previewContent: `✍️ ENGLISH WRITING SKILLS & GRAMMAR TEMPLATES
1. Format for Letter to the Editor:
• Sender's Address (2-3 lines)
• Date (e.g., 27 August 2026)
• Receiver's Designation & Address (The Editor, The Times of India, New Delhi)
• Subject: Regarding [Concise problem statement in 4-6 words]
• Salutation: Sir/Madam
• Body:
  - Para 1: Through the columns of your esteemed daily, I wish to draw the attention of concerned authorities...
  - Para 2: Detailed issues and impact on citizens...
  - Para 3: Suggested remedial actions...
• Complimentary Close: Yours sincerely / Yours faithfully
• Sender's Name`,
    fullContent: `✍️ COMPLETE ENGLISH EXAM WRITING BLUEPRINT

1. GOLDEN OPENING & CLOSING LINES FOR LETTER TO EDITOR:
- Opening: "Through the esteemed columns of your widely circulated newspaper, I would like to bring to the notice of the public and concerned municipal authorities the grave issue of..."
- Closing: "I earnestly hope that this letter finds a suitable corner in your daily and awakens the responsible departments into prompt and decisive action."

2. ANALYTICAL PARAGRAPH STRUCTURE (5 MARKS):
- Introduction (1-2 sentences): Paraphrase the given chart/graph title.
- Body Paragraph 1 (Trends & Highs/Lows): Use words like 'surged by', 'plummeted to', 'stagnated at', 'exponential leap'.
- Body Paragraph 2 (Comparison & Anomalies): 'In stark contrast to', 'whereas', 'consistently outpaced'.
- Conclusion (Summary): 'In a nutshell', 'Overall, the given data indicates a clear inclination towards...'

3. ERROR CORRECTION GOLDEN RULES:
- Subject-Verb Agreement: 'Neither of the boys was' (NOT were). 'A bouquet of flowers smells' (NOT smell).
- Prepositions: 'Congratulate ON' (NOT for), 'Accused OF' (NOT for), 'Different FROM' (NOT than).
- Modals: 'Lest you should' (NOT lest you might).`,
    createdAt: '2026-08-05',
  },
  {
    id: 'res-board-01',
    title: 'Class 10 Board Exam 2026: Official Model Papers & Answer Writing Presentation Blueprint',
    description: 'Expert analysis on how board examiners award step marks, top 10 presentation mistakes to avoid, margin formatting, diagram highlighting and time management hacks.',
    subject: 'Board Preparation',
    category: 'revision',
    accessLevel: 'pro',
    fileSize: '7.4 MB',
    pagesCount: 24,
    downloadsCount: 1650,
    isFeatured: true,
    previewContent: `🏆 TOPPER ANSWER SHEET STRATEGY:
1. 15-Minute Reading Time Utilization:
   - Identify which Section B / C / D questions you are 100% confident in.
   - Do NOT rush into solving; check MCQ options for traps.
2. Structure of Answers:
   - Underline key terms with pencil.
   - Leave 2 lines between consecutive answers.
   - Draw neat labeled diagrams in Biology/Physics with a ruler.
3. Time Management Breakdown:
   - Section A (20 MCQs): 25 mins
   - Section B (2 Marks × 6): 25 mins
   - Section C (3 Marks × 7): 45 mins
   - Section D (5 Marks × 3): 45 mins
   - Section E (Case-based 4 Marks × 3): 25 mins
   - Revision & Verification: 15 mins`,
    fullContent: `🏆 FULL BOARD PRESENTATION & TOPPER STRATEGY GUIDE

1. STEP-BY-STEP MARK ALLOCATION IN MATHS:
- Given data & Diagram: 0.5 - 1 Mark
- Formula statement: 1 Mark
- Calculation & Substitution: 1.5 - 2 Marks
- Final Answer with correct SI units in a box: 0.5 - 1 Mark
Always box the final value (e.g. [ Area = 154 cm² ]).

2. SCIENCE EXPERIMENT QUESTIONS:
When describing an activity (e.g. action of saliva on starch or refraction through a glass prism):
- Objective / Aim
- Materials Required
- Procedure / Setup
- Observation (What actually happened)
- Inference / Conclusion (Why it happened)

3. SOCIAL SCIENCE POINT-BASED WRITING:
- For a 5-mark question, write minimum 5 distinct bullet points with bold subheadings.
- Avoid writing long unformatted paragraphs.
- Reference historic dates, names, or constitutional articles wherever applicable.`,
    createdAt: '2026-08-22',
  },
];

export const INITIAL_QUIZZES: Quiz[] = [
  {
    id: 'quiz-sci-01',
    title: 'Class 10 Science: Chemical Reactions & Acids, Bases, Salts Mastery Test',
    subject: 'Science',
    description: 'Test your understanding of balancing equations, redox reactions, indicators, pH scale and salts with instant solutions.',
    accessLevel: 'free',
    durationMinutes: 15,
    totalQuestions: 6,
    questions: [
      {
        id: 'q1',
        question: 'What happens when dilute Hydrochloric Acid is added to iron filings?',
        options: [
          'Hydrogen gas and Iron chloride are produced',
          'Chlorine gas and Iron hydroxide are produced',
          'No reaction takes place',
          'Iron salt and water are produced',
        ],
        correctIndex: 0,
        explanation: 'Fe + 2HCl → FeCl₂ + H₂↑. Hydrogen gas and ferrous chloride are formed.',
      },
      {
        id: 'q2',
        question: 'Which of the following is a decomposition reaction that occurs in the presence of sunlight?',
        options: [
          '2H₂ + O₂ → 2H₂O',
          '2AgCl → 2Ag + Cl₂',
          'CaCO₃ → CaO + CO₂',
          'Zn + CuSO₄ → ZnSO₄ + Cu',
        ],
        correctIndex: 1,
        explanation: 'Silver Chloride decomposes into Silver and Chlorine gas in sunlight. It is used in black & white photography.',
      },
      {
        id: 'q3',
        question: 'Tooth decay starts when the pH of the mouth drops below what value?',
        options: ['7.0', '6.5', '5.5', '4.0'],
        correctIndex: 2,
        explanation: 'Tooth enamel (calcium hydroxyapatite) gets corroded when the pH in the mouth falls below 5.5 due to acid produced by bacteria.',
      },
      {
        id: 'q4',
        question: 'What is the chemical formula of Plaster of Paris (POP)?',
        options: ['CaSO₄·2H₂O', 'CaSO₄·½H₂O', 'CaSO₄·H₂O', 'Ca(OH)₂'],
        correctIndex: 1,
        explanation: 'Plaster of Paris is Calcium Sulphate Hemihydrate (CaSO₄·½H₂O). Gypsum is CaSO₄·2H₂O.',
      },
      {
        id: 'q5',
        question: 'In the reaction: CuO + H₂ → Cu + H₂O, which substance acts as the reducing agent?',
        options: ['CuO', 'H₂', 'Cu', 'H₂O'],
        correctIndex: 1,
        explanation: 'H₂ gains oxygen to become H₂O (it gets oxidized), hence it acts as the reducing agent.',
      },
      {
        id: 'q6',
        question: 'Which gas is evolved when an acid reacts with a metal hydrogen carbonate?',
        options: ['Hydrogen (H₂)', 'Oxygen (O₂)', 'Carbon dioxide (CO₂)', 'Nitrogen (N₂)'],
        correctIndex: 2,
        explanation: 'Acid + Metal Hydrogen Carbonate → Salt + Water + Carbon dioxide gas (turns lime water milky).',
      },
    ],
    createdAt: '2026-08-12',
  },
  {
    id: 'quiz-math-01',
    title: 'Class 10 Mathematics: Real Numbers & Quadratic Equations Speed Drill',
    subject: 'Mathematics',
    description: 'Rapid-fire questions on HCF/LCM fundamental theorem of arithmetic, discriminant properties and zeroes of polynomials.',
    accessLevel: 'basic',
    durationMinutes: 12,
    totalQuestions: 5,
    questions: [
      {
        id: 'mq1',
        question: 'If HCF(a, b) = 12 and a × b = 1800, what is the value of LCM(a, b)?',
        options: ['120', '150', '180', '200'],
        correctIndex: 1,
        explanation: 'We know HCF × LCM = a × b => 12 × LCM = 1800 => LCM = 1800 / 12 = 150.',
      },
      {
        id: 'mq2',
        question: 'For what value of k will the quadratic equation 2x² + kx + 3 = 0 have two equal real roots?',
        options: ['±2√6', '±√6', '±4', '±2√3'],
        correctIndex: 0,
        explanation: 'For equal roots, Discriminant D = b² - 4ac = 0 => k² - 4(2)(3) = 0 => k² = 24 => k = ±√24 = ±2√6.',
      },
      {
        id: 'mq3',
        question: 'If one zero of the polynomial p(x) = (k - 1)x² + kx + 1 is -3, then the value of k is:',
        options: ['4/3', '-4/3', '2/3', '-2/3'],
        correctIndex: 0,
        explanation: 'p(-3) = 0 => (k - 1)(-3)² + k(-3) + 1 = 0 => 9k - 9 - 3k + 1 = 0 => 6k = 8 => k = 8/6 = 4/3.',
      },
      {
        id: 'mq4',
        question: 'The decimal expansion of the rational number 14587 / 1250 will terminate after how many decimal places?',
        options: ['1', '2', '3', '4'],
        correctIndex: 3,
        explanation: 'Denominator 1250 = 2¹ × 5⁴. The highest power of 2 or 5 is 4. Hence it terminates after 4 decimal places.',
      },
      {
        id: 'mq5',
        question: 'If the roots of ax² + bx + c = 0 are reciprocal of each other, then:',
        options: ['a = b', 'b = c', 'c = a', 'a = 1/c'],
        correctIndex: 2,
        explanation: 'Let roots be α and 1/α. Product of roots = α × (1/α) = 1 = c/a => c = a.',
      },
    ],
    createdAt: '2026-08-16',
  },
  {
    id: 'quiz-eng-01',
    title: 'English Zone: Tenses, Modals & Common Error Spotting Challenge',
    subject: 'English',
    description: 'Master spoken and written English accuracy with targeted sentence correction and vocabulary drills.',
    accessLevel: 'free',
    durationMinutes: 10,
    totalQuestions: 5,
    questions: [
      {
        id: 'eq1',
        question: 'Choose the correct form: "Neither of the candidates _____ qualified for the post."',
        options: ['is', 'are', 'were', 'have been'],
        correctIndex: 0,
        explanation: '"Neither of" is followed by a plural noun but takes a singular verb. Hence "is" is correct.',
      },
      {
        id: 'eq2',
        question: 'Identify the error: "He has been living in Delhi since five years."',
        options: ['has been', 'living', 'since five years', 'in Delhi'],
        correctIndex: 2,
        explanation: '"For" is used for a duration/period of time ("for five years"). "Since" is used for a point in time (e.g. "since 2021").',
      },
      {
        id: 'eq3',
        question: 'Which word is an antonym for "Candid"?',
        options: ['Honest', 'Deceitful', 'Blunt', 'Straightforward'],
        correctIndex: 1,
        explanation: 'Candid means frank, open, and honest. Deceitful means dishonest or misleading.',
      },
      {
        id: 'eq4',
        question: 'Complete the sentence: "Walk carefully lest you _____ stumble."',
        options: ['would', 'should', 'might', 'will'],
        correctIndex: 1,
        explanation: 'The conjunction "lest" is always paired with the modal auxiliary "should".',
      },
      {
        id: 'eq5',
        question: 'What is the passive voice of: "The teacher praised the student"?',
        options: [
          'The student was praised by the teacher.',
          'The student has been praised by the teacher.',
          'The student is praised by the teacher.',
          'The student was being praised by the teacher.',
        ],
        correctIndex: 0,
        explanation: 'Simple past active (praised) transforms into was/were + past participle (was praised).',
      },
    ],
    createdAt: '2026-08-19',
  },
  {
    id: 'quiz-gk-01',
    title: 'Knowledge Hub: General Knowledge & Science Trivia Mega Quiz',
    subject: 'Knowledge Hub',
    description: 'Explore Indian geography, space missions, world wonders, and general awareness.',
    accessLevel: 'pro',
    durationMinutes: 10,
    totalQuestions: 5,
    questions: [
      {
        id: 'gq1',
        question: 'Which Indian river is known as the "Sorrow of Bengal"?',
        options: ['Damodar River', 'Kosi River', 'Hooghly River', 'Brahmaputra'],
        correctIndex: 0,
        explanation: 'Damodar River was historically known as the Sorrow of Bengal due to frequent ravaging floods.',
      },
      {
        id: 'gq2',
        question: 'Which is the largest gland in the human body?',
        options: ['Pancreas', 'Liver', 'Thyroid', 'Pituitary'],
        correctIndex: 1,
        explanation: 'The liver is the largest internal organ and gland in the human body, weighing about 1.5 kg.',
      },
      {
        id: 'gq3',
        question: 'ISRO’s Aditya-L1 satellite was placed in halo orbit around which Lagrange point?',
        options: ['L1', 'L2', 'L3', 'L5'],
        correctIndex: 0,
        explanation: 'Aditya-L1 is placed around Lagrange point 1 (L1) of the Sun-Earth system, ~1.5 million km from Earth.',
      },
      {
        id: 'gq4',
        question: 'Who is known as the Father of the Indian Constitution?',
        options: ['Mahatma Gandhi', 'Dr. B.R. Ambedkar', 'Jawaharlal Nehru', 'Sardar Vallabhbhai Patel'],
        correctIndex: 1,
        explanation: 'Dr. Bhimrao Ramji Ambedkar served as the Chairman of the Drafting Committee of the Constitution.',
      },
      {
        id: 'gq5',
        question: 'Which planet is called the "Morning Star" or "Evening Star"?',
        options: ['Mars', 'Venus', 'Jupiter', 'Mercury'],
        correctIndex: 1,
        explanation: 'Venus is the brightest natural object in Earth\'s sky after the Moon, often visible right before sunrise or after sunset.',
      },
    ],
    createdAt: '2026-08-21',
  },
];

export const INITIAL_YOUTUBE_VIDEOS: YouTubeVideo[] = [
  {
    id: 'yt-01',
    title: 'Class 10 Science: Chemical Reactions & Equations in ONE SHOT | Full Chapter Revision',
    youtubeId: 'dQw4w9WgXcQ', // fallback or real channel embed
    category: 'Latest Videos',
    views: '45K views',
    duration: '1 hr 15 mins',
    thumbnailUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80',
    description: 'Learn complete chemical reactions with balancing tricks, color changes, and 100% board guaranteed questions.',
    publishedAt: '2 days ago',
  },
  {
    id: 'yt-02',
    title: 'Trigonometry Table Short Trick! Remember all values in 2 Minutes | Krishna Study Wallah',
    youtubeId: 'L_LUpnjgPso',
    category: 'Popular Videos',
    views: '120K views',
    duration: '8 mins 40 sec',
    thumbnailUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80',
    description: 'Hand trick to remember Sin, Cos, Tan 0°, 30°, 45°, 60°, 90° values effortlessly.',
    publishedAt: '3 weeks ago',
  },
  {
    id: 'yt-03',
    title: 'Daily Use English Sentences to Speak English Fluently at School & Home',
    youtubeId: 'fJ9rUzIMcZQ',
    category: 'Latest Videos',
    views: '32K views',
    duration: '22 mins',
    thumbnailUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80',
    description: '50 daily use English conversational sentences with Hindi translation and perfect pronunciation.',
    publishedAt: '5 days ago',
  },
  {
    id: 'yt-04',
    title: 'How to score 95%+ in Class 10 Board Exams | 4-Month Strict Time Table & Strategy',
    youtubeId: '3JZ_D3ELwOQ',
    category: 'Popular Videos',
    views: '88K views',
    duration: '18 mins 15 sec',
    thumbnailUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80',
    description: 'Step-by-step preparation plan, daily study routine, revision cycles, and avoiding burnout.',
    publishedAt: '1 month ago',
  },
  {
    id: 'yt-05',
    title: 'Super Fast Physics Formula Revision | Electricity & Magnetism #Shorts',
    youtubeId: 'kJQP7kiw5Fk',
    category: 'Shorts',
    views: '210K views',
    duration: '58 sec',
    thumbnailUrl: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?auto=format&fit=crop&w=800&q=80',
    description: 'Every electricity formula in 60 seconds with units and dimensions.',
    publishedAt: '1 week ago',
  },
  {
    id: 'yt-06',
    title: 'Difference between Say, Tell, Speak and Talk! #EnglishShorts',
    youtubeId: 'ZbZSe6N_BXs',
    category: 'Shorts',
    views: '165K views',
    duration: '45 sec',
    thumbnailUrl: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=800&q=80',
    description: 'Never confuse these 4 common English verbs again in conversational English.',
    publishedAt: '2 weeks ago',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Aarav Sharma',
    classOrGrade: 'Class 10 CBSE',
    city: 'Patna, Bihar',
    avatarBg: 'bg-emerald-600',
    rating: 5,
    comment: 'The handwritten Science notes from KSW Pro plan made chemistry equations so simple! I scored 96/100 in my pre-boards.',
    plan: 'Pro Member',
    achievement: 'Scored 96/100 in Pre-Boards',
  },
  {
    id: 't-2',
    name: 'Priya Patel',
    classOrGrade: 'Class 10 State Board',
    city: 'Ahmedabad, Gujarat',
    avatarBg: 'bg-indigo-600',
    rating: 5,
    comment: 'I joined KSW Elite for doubt clearing and maths practice. Krishna Sir’s trigonometry shortcuts are pure gold. Highly recommend to all students!',
    plan: 'Elite Scholar',
    achievement: 'Maths improved from 62% to 94%',
  },
  {
    id: 't-3',
    name: 'Rohan Verma',
    classOrGrade: 'Class 9 Student',
    city: 'Lucknow, Uttar Pradesh',
    avatarBg: 'bg-amber-600',
    rating: 5,
    comment: 'English Zone vocabulary and daily use sentences helped me speak confidently in my school debate competition.',
    plan: 'Basic Member',
    achievement: '1st Prize in School English Debate',
  },
  {
    id: 't-4',
    name: 'Sneha Mukherjee',
    classOrGrade: 'Class 10 CBSE',
    city: 'Kolkata, West Bengal',
    avatarBg: 'bg-rose-600',
    rating: 5,
    comment: 'The UPI payment was verified within hours and the high-res revision booklets were instantly unlocked. Best student platform for just ₹50/month!',
    plan: 'Pro Member',
    achievement: 'Completed full syllabus 2 months early',
  },
];

export const ENGLISH_ZONE_CONTENT = {
  dailyPhrases: [
    { hindi: 'मुझे समझ नहीं आया।', english: 'I didn’t catch that. / I didn’t understand.', context: 'When you want someone to repeat' },
    { hindi: 'क्या आप दोहरा सकते हैं?', english: 'Could you please repeat that?', context: 'Polite classroom request' },
    { hindi: 'यह काम बहुत आसान है।', english: 'It’s a piece of cake. / It’s very easy.', context: 'Idiomatic spoken English' },
    { hindi: 'चिंता मत करो, सब ठीक हो जाएगा।', english: 'Don’t worry, everything will fall into place.', context: 'Encouraging a classmate' },
    { hindi: 'मैं अपनी पूरी कोशिश करूंगा।', english: 'I will give it my best shot. / I will try my best.', context: 'Commitment to study goals' },
    { hindi: 'समय तेजी से बीत रहा है।', english: 'Time is flying by.', context: 'Exam season reminder' },
    { hindi: 'मुद्दे पर आओ।', english: 'Cut to the chase. / Come to the point.', context: 'Group discussions' },
    { hindi: 'मेरी बात ध्यान से सुनो।', english: 'Lend me your ears. / Listen to me carefully.', context: 'Presentations & speeches' },
  ],
  vocabulary: [
    { word: 'Persevere', type: 'Verb', phonetic: '/ˌpɜːrsəˈvɪr/', meaning: 'Continue in a course of action even in the face of difficulty with little or no prospect of success.', mnemonic: 'Pursue + Severe obstacles = Persevere', example: 'She persevered in her maths practice and secured the top rank.' },
    { word: 'Meticulous', type: 'Adjective', phonetic: '/məˈtɪkjələs/', meaning: 'Showing great attention to detail; very careful and precise.', mnemonic: 'Maths + Calculation = Requires Meticulous work', example: 'His handwritten notes were meticulous and organized.' },
    { word: 'Eloquent', type: 'Adjective', phonetic: '/ˈeləkwənt/', meaning: 'Fluent or persuasive in speaking or writing.', mnemonic: 'Elegant + Quote = Eloquent speaker', example: 'The student gave an eloquent speech on climate change.' },
    { word: 'Exemplary', type: 'Adjective', phonetic: '/ɪɡˈzempləri/', meaning: 'Serving as a desirable model; representing the best of its kind.', mnemonic: 'Example + Legendary = Exemplary work', example: 'Krishna Study Wallah provides exemplary revision materials.' },
  ],
  grammarRules: [
    {
      title: 'Since vs. For (Mastering Time Prepositions)',
      rule: 'Use "Since" for a specific starting point in time (Since 2020, Since morning, Since Monday). Use "For" for a duration of time (For 3 hours, For 5 days, For 2 years).',
      wrongExample: 'He is studying since 4 hours.',
      rightExample: 'He has been studying for 4 hours.',
    },
    {
      title: 'Subject-Verb Agreement with "Neither... Nor" & "Either... Or"',
      rule: 'The verb must agree with the subject closest to it.',
      wrongExample: 'Neither the teacher nor the students was present.',
      rightExample: 'Neither the teacher nor the students were present.',
    },
    {
      title: 'Confusing Verbs: Lay vs. Lie',
      rule: '"Lie" means to recline or be in a flat position (does not take an object). "Lay" means to put or place something down (takes a direct object: Lay the book on the table).',
      wrongExample: 'I am going to lay down for a quick nap.',
      rightExample: 'I am going to lie down for a quick nap.',
    },
    {
      title: 'Active vs. Passive Voice in Scientific Reports',
      rule: 'Passive voice is preferred in scientific experiments to maintain objectivity and focus on the result rather than the actor.',
      wrongExample: 'I heated the test tube for five minutes.',
      rightExample: 'The test tube was heated for five minutes.',
    },
  ],
  speakingScenarios: [
    {
      title: 'Classroom: Asking Teacher for Doubt Clarification',
      prompt: 'Imagine you did not understand step 3 of the quadratic equation derivation.',
      sampleDialogue: [
        { speaker: 'Student', text: 'Excuse me, Sir. May I ask a quick question regarding step 3 on the board?' },
        { speaker: 'Teacher', text: 'Yes, please go ahead. Which part seems confusing?' },
        { speaker: 'Student', text: 'Could you please explain how we factored out 2a in the third line? I want to make sure my notes are accurate.' },
        { speaker: 'Teacher', text: 'Excellent observation! Let us look at the middle term coefficient again.' },
      ],
    },
    {
      title: 'Self-Introduction in English at School Assembly',
      prompt: 'Introducing yourself confidently to teachers and peers.',
      sampleDialogue: [
        { speaker: 'You', text: 'Good morning respected teachers and dear friends. My name is Krishna, and I am a student of Class 10. Today I am thrilled to share my insights on how daily revision shapes our academic confidence.' },
      ],
    },
  ],
};

export const KNOWLEDGE_HUB_CONTENT = {
  gkHighlights: [
    { category: 'Science & Space', title: 'Why is the Sky Blue?', fact: 'Rayleigh scattering causes shorter blue wavelengths of sunlight to scatter in all directions by the gas molecules in Earth’s atmosphere more than red wavelengths.' },
    { category: 'Indian History', title: 'The Ashok Chakra', fact: 'The 24 spokes in the Ashoka Chakra represent 24 virtues and the eternal wheel of law (Dharma). It is rendered from the Lion Capital of Ashoka at Sarnath.' },
    { category: 'Geography', title: 'The Cold Desert of India', fact: 'Ladakh is known as the cold desert of India because it lies in the rain shadow of the Himalayas and receives less than 10 cm of annual rainfall.' },
    { category: 'Human Biology', title: 'Speed of Nerve Impulses', fact: 'Nerve impulses in the human nervous system can travel at astonishing speeds up to 120 meters per second (about 432 km/h) along myelinated neurons!' },
    { category: 'Inventions', title: 'Origin of Zero', fact: 'The concept of Zero (Shunya) as a mathematical digit and placeholder was formally developed by ancient Indian mathematician and astronomer Brahmagupta in 628 CE.' },
  ],
  didYouKnow: [
    'Honey never spoils. Archaeologists have found pots of honey in ancient Egyptian tombs that are over 3,000 years old and still perfectly edible!',
    'A single lightning bolt contains enough energy to toast 100,000 slices of bread.',
    'Venus spins backwards compared to most planets in our solar system; its day is longer than its year!',
    'The human brain produces enough electricity to power a small 20-watt light bulb.',
  ],
};

export const CAREER_ZONE_CONTENT = {
  streams: [
    {
      id: 'science-pcm',
      name: 'Science (PCM) - Physics, Chemistry, Maths',
      tag: 'Engineering, Tech & Applied Science',
      badgeColor: 'bg-blue-600 text-white',
      overview: 'Ideal for students with strong analytical, mathematical, and logical problem-solving skills.',
      keySubjects: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science / IP / English'],
      topCareers: ['Software Engineering & AI', 'Mechanical / Aerospace Engineering', 'Architecture (B.Arch)', 'Commercial Pilot', 'Data Science & Analytics', 'Defense Services (NDA)'],
      futureOutlook: 'High demand for AI developers, robotics engineers, and clean energy researchers.',
    },
    {
      id: 'science-pcb',
      name: 'Science (PCB) - Physics, Chemistry, Biology',
      tag: 'Medical, Healthcare & Life Sciences',
      badgeColor: 'bg-emerald-600 text-white',
      overview: 'Ideal for students passionate about biological systems, medical care, genetics, and biotechnology.',
      keySubjects: ['Physics', 'Chemistry', 'Biology', 'Psychology / Biotech / English'],
      topCareers: ['Doctor (MBBS / BDS / BAMS / BHMS)', 'Biotechnology & Genetic Engineering', 'Pharmacy (B.Pharm)', 'Nursing & Allied Health', 'Veterinary Sciences', 'Forensic Sciences'],
      futureOutlook: 'Biotech, telemedicine, and personalized genomic medicine will drive massive growth.',
    },
    {
      id: 'commerce',
      name: 'Commerce (with / without Maths)',
      tag: 'Business, Finance, Banking & Management',
      badgeColor: 'bg-amber-600 text-white',
      overview: 'Ideal for students interested in economics, financial markets, business management, and corporate law.',
      keySubjects: ['Accountancy', 'Business Studies', 'Economics', 'Applied Maths / IP / English'],
      topCareers: ['Chartered Accountant (CA)', 'Investment Banker & Financial Analyst', 'Company Secretary (CS)', 'Business Management (BBA/MBA)', 'Corporate Law (BA LLB)', 'Actuarial Sciences'],
      futureOutlook: 'Fintech, algorithmic trading, and startup entrepreneurship offer high global compensation.',
    },
    {
      id: 'arts-humanities',
      name: 'Arts & Humanities',
      tag: 'Civil Services, Media, Law & Design',
      badgeColor: 'bg-purple-600 text-white',
      overview: 'Ideal for students passionate about history, policy, literature, creative arts, and social systems.',
      keySubjects: ['History', 'Political Science', 'Geography', 'Psychology / Sociology / Fine Arts'],
      topCareers: ['Civil Services (UPSC IAS/IPS/IFS)', 'Judiciary & Corporate Law', 'Journalism & Digital Media', 'UI/UX & Product Design', 'International Relations & Diplomacy', 'Clinical Psychology'],
      futureOutlook: 'High demand for public policy analysts, behavioral scientists, and creative digital designers.',
    },
  ],
  skills: [
    { name: 'AI Literacy & Prompt Engineering', desc: 'Understanding generative AI, automating research, and learning to build AI-assisted workflows.', priority: 'Must-have for 2026+' },
    { name: 'Public Speaking & English Communication', desc: 'Presenting ideas clearly, mastering body language, and convincing audiences in interviews.', priority: 'Universal Leadership Skill' },
    { name: 'Coding & Data Analytics (Python/SQL)', desc: 'Writing clean code, querying data, and understanding how modern digital platforms operate.', priority: 'High Income Skill' },
    { name: 'Financial Literacy & Budgeting', desc: 'Understanding compound interest, taxes, stock markets, and smart saving early in student life.', priority: 'Life Mastery' },
  ],
};
