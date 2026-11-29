// Single source of truth for all four design variants.
// Sources: GAME logo, "Synergeversity" website-layout deck (2026),
// and "Future Ready Skills Development Series 2027" admissions plan (Dr. SK Prasad).
// Live gameedu.in is currently a "coming soon" placeholder, so nothing to preserve there.
// Items marked PLACEHOLDER need real data from the client before launch.

export const brand = {
  short: 'GAME',
  long: 'Global Academy of Management and Entrepreneurship',
  initiative: 'Synergeversity',
  initiativeLine: 'Partnering with universities in making next-generation professionals',
  domain: 'gameedu.in',
  colors: { navy: '#0F2167', red: '#E3120B' }, // sampled from the logo
  logo: '/brand/game-logo.jpg',
}

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'programs', label: 'Programs' },
  { id: 'series', label: 'Future Ready 2027' },
  { id: 'partners', label: 'Partners' },
  { id: 'events', label: 'Events' },
  { id: 'faq', label: 'FAQs' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  summary:
    'GAME works alongside universities to turn students into professionals industry wants to hire. We design curriculum with employers, train faculty, run blended learning on our own LMS, and open international doors for students — from Class XII bridge courses to undergraduate, postgraduate and upskilling programs.',
  vision:
    'A generation of graduates who are ready for work on day one, wherever in the world that work is.',
  mission:
    'Bring industry, international partners and modern teaching into every university we work with, so that what students learn matches what the world needs.',
  objectives: [
    'Integrate industry into curriculum, projects and internships',
    'Build international partnerships for exchange and dual-credit',
    'Support partner institutions through accreditation',
    'Develop faculty in modern, blended teaching',
    'Give students early exposure to emerging technologies',
  ],
}

// The ten capabilities GAME brings to a partner university (deck slide 2).
export const capabilities = [
  { title: 'Industry integration', text: 'Employers co-design modules, mentor projects and assess outcomes.' },
  { title: 'International partnerships', text: 'Student exchange, study-abroad pathways and joint certification.' },
  { title: 'Accreditations', text: 'Hands-on support for NAAC, NBA and international accreditation readiness.' },
  { title: 'Foreign languages', text: 'Language tracks that prepare students for global classrooms and careers.' },
  { title: 'Curriculum design', text: 'Outcome-based syllabi mapped to current industry roles.' },
  { title: 'Faculty development', text: 'Training programs that keep teaching current and practical.' },
  { title: 'Blended learning', text: 'Classroom plus online, designed together rather than bolted on.' },
  { title: 'Internships', text: 'Structured placements with partner companies, tracked end to end.' },
  { title: 'Funded research projects', text: 'Research tie-ups that bring grants and real problems to campus.' },
  { title: 'LMS', text: 'One learning platform for content, assessment and progress.' },
]

// Program families (deck slide 3 "Programs").
export const programs = [
  {
    title: 'Industry-integrated university partnerships',
    level: 'Undergraduate',
    text: 'BBA, B.Com and BCA delivered with partner universities, with industry modules, live projects and internships built into every semester.',
  },
  {
    title: 'Global MBA',
    level: 'Postgraduate',
    text: 'A management degree with international faculty, exchange options and a capstone with a real company.',
  },
  {
    title: 'Diploma and certification programs',
    level: 'Upskilling',
    text: 'Short, focused credentials for students and working professionals who need a specific skill now.',
  },
  {
    title: 'Global partnerships for student exchange',
    level: 'International',
    text: 'Semester and summer exchanges with partner institutions abroad.',
  },
  {
    title: 'Learning management system',
    level: 'Platform',
    text: 'Every course, assignment and certificate in one place, for students, faculty and partner institutions.',
  },
]

// Future Ready Skills Development Series 2027 (admissions support plan).
export const series = {
  title: 'Future Ready Skills Development Series 2027',
  headline: "Learn today's board subjects through tomorrow's technologies",
  sub: 'Free certificate courses for Class XII students heading to undergraduate programs, run with Srinivas University, Bengaluru campus.',
  promise: ['Score better in Class XII', 'Explore future technologies', 'Earn a certificate'],
  partner: 'Srinivas University, Bengaluru Campus',
  lead: 'Dr. SK Prasad',
  format: {
    totalHours: 4,
    blocks: [
      { label: 'Master class', hours: 3, text: 'Board-exam concepts, explained properly, then carried into how industry uses them.' },
      { label: 'Practical workshop', hours: 1, text: 'Hands-on work with real tools: Excel Solver, Sheets, analytics and AI tools.' },
      { label: 'Certificate', hours: 0, text: 'Certificate of Participation in Emerging Technologies, presented on the day.' },
    ],
    mode: 'Offline / online hybrid',
    eligibility: 'Class XII CBSE, ICSE and State Board students',
    cost: 'Free',
    faculty: 'Srinivas University faculty, industry experts and alumni',
    outcomes: ['Board exam relevance', 'Employability awareness', 'Career guidance', 'Credits toward BCA orientation (optional)', 'A visit to the university campus, labs and career centre'],
  },
  streams: [
    {
      id: 'commerce',
      name: 'Commerce & Management',
      for: 'For students heading to BBA and B.Com',
      courses: [
        { title: 'Matrices & Linear Programming in Corporate Logistics', board: 'Class 12 Mathematics: matrices, determinants, LPP', practical: 'Solve a real factory resource-optimisation problem with MS Excel Solver.', cert: 'Certificate in Operations Research & Matrix Applications' },
        { title: 'National Income & Macro-Economic Forecasting', board: 'Class 12 Economics: national income, aggregates, money & banking', practical: "Plot India's macro indicators in Google Sheets and run a trend forecast.", cert: 'Certificate in Macroeconomic Data Analytics' },
        { title: 'Probability & Predictive Analytics in Market Research', board: "Applied Maths / ISC Maths: probability, Bayes' theorem, distributions", practical: 'Calculate customer churn probability on mock telecom data.', cert: 'Certificate in Predictive Business Analytics' },
        { title: 'Financial Statement Analysis & Corporate Valuation', board: 'Class 12 Accountancy: ratio analysis, cash flow statements', practical: "Build a live financial-health dashboard from a listed Indian company's statements.", cert: 'Certificate in Financial Analytics & Corporate Valuation' },
        { title: 'Strategic Principles of Management for Modern Startups', board: 'Business Studies: Taylor, Fayol, planning & organising', practical: 'Rescue a failing startup by reorganising its management framework.', cert: 'Certificate in Agile Management Practices' },
        { title: 'Consumer Behaviour, Marketing Mix & Brand Building', board: 'Business Studies: the 4 Ps of marketing management', practical: 'Design a digital marketing funnel and a Gen-Z ad creative in Canva.', cert: 'Certificate in Digital Marketing Strategy & Analytics' },
        { title: 'Human Resource Management & Leadership Metrics', board: 'Business Studies: staffing, directing, controlling', practical: 'Run a data-driven hiring drive and score employee retention.', cert: 'Certificate in Talent Management & People Analytics' },
        { title: 'Digital Banking, Financial Markets & Fin-Tech', board: 'Business Studies: money & capital markets, SEBI, banking', practical: 'Trade in a virtual stock market and diversify a portfolio.', cert: 'Certificate in Financial Markets & Digital Banking' },
        { title: 'E-Commerce Channels, Logistics & Consumer Protection', board: 'Business Studies: distribution channels, Consumer Protection Act 2019', practical: 'Map an e-commerce fulfilment route balancing speed against cost.', cert: 'Certificate in E-Commerce Logistics & Consumer Law' },
        { title: 'Sources of Business Finance & Capital Structure', board: 'Business Studies: capital structure, fixed & working capital', practical: 'Model the debt-equity mix that minimises WACC for an online brand.', cert: 'Certificate in Capital Structuring & Corporate Finance' },
      ],
    },
    {
      id: 'computing',
      name: 'Computer Applications',
      for: 'For students heading to BCA',
      courses: [
        { title: 'Applied Artificial Intelligence', board: 'Probability, statistics, matrices, functions, LPP', practical: 'Predict exam scores with a spreadsheet AI model.', cert: 'Certificate in Applied Artificial Intelligence' },
        { title: 'Machine Learning through Physics and Science', board: 'Physics: motion, measurement, electricity, data interpretation', practical: 'Build a simple temperature prediction model.', cert: 'Certificate in Machine Learning Concepts' },
        { title: 'Generative AI for English and Communication', board: 'English: essay, report writing, comprehension', practical: 'Draft professional reports and essay outlines with AI.', cert: 'Certificate in Generative AI & Academic Communication' },
        { title: 'Cyber Security for Digital Citizens', board: 'Computer Science, IP, networking concepts', practical: 'Spot fake websites and test password strength.', cert: 'Certificate in Cyber Safety & Ethical Hacking Fundamentals' },
        { title: 'Quantum Computing through Class XII Physics', board: 'Modern physics: atoms, nuclei, semiconductors, waves', practical: 'Play a quantum game and explore an interactive qubit.', cert: 'Certificate in Quantum Computing Fundamentals' },
        { title: 'AI and Data Analytics for Business Decisions', board: 'Business Studies, Economics, Statistics', practical: 'Build sales dashboards in spreadsheets.', cert: 'Certificate in AI-Powered Data Analytics' },
        { title: 'Game Design and Interactive Computing', board: 'Computer Science, Maths, Physics, multimedia', practical: 'Design a simple game and its character logic.', cert: 'Certificate in Gaming Technology & Interactive Design' },
        { title: 'Deep Tech Innovations and Future Technologies', board: 'Science, technology, innovation studies', practical: 'Robotics simulation and a smart-technology design challenge.', cert: 'Certificate in Deep Tech & Emerging Innovations' },
        { title: 'Computer Vision and AI in Everyday Life', board: 'Mathematics, Physics, Computer Science', practical: 'Object detection demo and AI image analysis.', cert: 'Certificate in Computer Vision & Intelligent Systems' },
        { title: 'Future Ready Computing Careers', board: 'Career education, computer applications, entrepreneurship', practical: 'Map your career and start a personal digital portfolio.', cert: 'Certificate in Future Computing Careers & Digital Skills' },
      ],
    },
  ],
}

// Simple facts that are true from the source material (no invented metrics).
export const facts = [
  { value: 20, label: 'free certificate courses' },
  { value: 4, label: 'hours per course' },
  { value: 2, label: 'streams: commerce and computing' },
  { value: 0, prefix: '₹', label: 'cost to students' },
]

// Student journey: the "explainable" story of how GAME works.
export const journey = [
  { step: 'Class XII', text: 'Join a free 4-hour course mapped to a subject you are already studying for boards.' },
  { step: 'Certificate', text: 'Finish the practical and leave with a certificate and a campus visit.' },
  { step: 'Undergraduate', text: 'Enter an industry-integrated BBA, B.Com or BCA at a partner university.' },
  { step: 'Global exposure', text: 'Internships, exchange programs and foreign languages along the way.' },
  { step: 'Career', text: 'Graduate with projects, credentials and employers who already know you.' },
]

export const partners = {
  universities: ['Srinivas University, Bengaluru'], // others PLACEHOLDER
  note: 'Affiliations and accreditations of partner institutions will be listed here.', // PLACEHOLDER
}

// PLACEHOLDER events: dates are illustrative until confirmed.
export const events = [
  { title: 'Future Ready Series: Commerce & Management batch', when: 'January 2027', where: 'Srinivas University, Bengaluru', kind: 'Bootcamp' },
  { title: 'Future Ready Series: Computer Applications batch', when: 'February 2027', where: 'Srinivas University, Bengaluru + online', kind: 'Bootcamp' },
  { title: 'Campus open day for Class XII students and parents', when: 'March 2027', where: 'Bengaluru campus', kind: 'Open day' },
]

export const faqs = [
  { q: 'Who can join the Future Ready courses?', a: 'Class XII students from CBSE, ICSE and State Boards who plan to join an undergraduate program.' },
  { q: 'Is it really free?', a: 'Yes. The courses, materials and certificate cost nothing.' },
  { q: 'How long is each course?', a: 'Four hours: a three-hour master class and a one-hour practical, followed by the certificate.' },
  { q: 'Will it help with my board exams?', a: 'Every course is mapped to a Class XII board topic, so the master class doubles as revision.' },
  { q: 'Can I attend online?', a: 'Courses run in a hybrid format. Attending on campus also gets you a tour of the labs and career centre.' },
  { q: 'How does GAME work with universities?', a: 'We bring industry integration, international partnerships, curriculum and faculty development, blended learning and an LMS to partner institutions.' },
]

// PLACEHOLDER contact details: confirm before launch.
export const contact = {
  email: 'admissions@gameedu.in',
  phone: '+91 00000 00000',
  city: 'Bengaluru, India',
}
