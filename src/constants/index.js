// Navigation Links
export const NAV_LINKS = [
  { name: 'Home', href: '#', icon: 'home' },
  { name: 'About', href: '#about', icon: 'person' },
  { name: 'Services', href: '#services', icon: 'category' },
  { name: 'Skills', href: '#skills', icon: 'bolt' },
  { name: 'Education', href: '#education', icon: 'school' },
  { name: 'Experience', href: '#experience', icon: 'work_outline' },
  { name: 'Certificates', href: '#certificates', icon: 'verified_user' },
  { name: 'Projects', href: '#projects', icon: 'folder_open' },
  // { name: 'Testimonials', href: '#testimonials', icon: 'chat_bubble_outline' },
  { name: 'Contact', href: '#contact', icon: 'mail_outline' }
];

// Personal Information
export const PERSONAL_INFO = {
  name: 'MD. Anwar Hossen',
  title: 'Forward-Deployed Engineer | Full-Stack Developer',
  subtitle: 'ASP.NET Core, C#, React, Next.js, Node.js | SQL Server & PostgreSQL | End-to-End Implementation & Client Delivery',
  experience: '2+ Years',
  email: 'anwarhossendeveloper21@gmail.com',
  phone: '+8801777498421',
  location: 'Bangladesh',
  profileImage: '/anwarhossen.jpg',
  anwarImage: '/anwarhossen.jpg'
};

// Social Links
export const SOCIAL_LINKS = {
  github: 'https://github.com/anwarhossen-dev',
  linkedin: 'https://linkedin.com/in/anowar21',
  facebook: 'https://www.facebook.com/MD.Anowarhossenkabir/',
  whatsapp: 'https://wa.me/8801777498421',
  email: 'mailto:anwarhossendeveloper21@gmail.com'
};

// Skills Data
export const SKILLS = {
  frontend: [
    { name: 'React.js', level: 90, icon: 'fab fa-react' },
    { name: 'JavaScript', level: 85, icon: 'fab fa-js-square' },
    { name: 'HTML5', level: 95, icon: 'fab fa-html5' },
    { name: 'CSS3', level: 90, icon: 'fab fa-css3-alt' },
    { name: 'Bootstrap 5', level: 88, icon: 'fab fa-bootstrap' },
    { name: 'Tailwind CSS', level: 85, icon: 'fas fa-palette' }
  ],
  backend: [
    { name: 'ASP.NET Core', level: 85, icon: 'fas fa-code' },
    { name: 'C#', level: 80, icon: 'fas fa-hashtag' },
    { name: 'Node.js', level: 80, icon: 'fab fa-node-js' },
    { name: 'Express.js', level: 75, icon: 'fas fa-server' }
  ],
  database: [
    { name: 'MS SQL Server', level: 85, icon: 'fas fa-database' },
    { name: 'MongoDB', level: 70, icon: 'fas fa-leaf' },
    { name: 'Postgresql', level: 65, icon: 'fas fa-database' },
    { name: 'Entity Framework', level: 80, icon: 'fas fa-layer-group' }
  ],
  tools: [
    { name: 'Visual Studio', level: 90, icon: 'fas fa-code' },
    { name: 'VS Code', level: 95, icon: 'fas fa-code' },
    { name: 'Git', level: 85, icon: 'fab fa-git-alt' },
    { name: 'GitHub Actions', level: 85, icon: 'fab fa-github' },
    { name: 'Docker', level: 75, icon: 'fab fa-docker' },
    { name: 'Google Cloud Load Balancing', level: 80, icon: 'fas fa-cloud' }
  ],
  ai: [
    { name: 'Gemini CLI', level: 98, icon: 'fas fa-terminal' },
    { name: 'Claude 3.5 Sonnet', level: 96, icon: 'fas fa-brain' },
    { name: 'ChatGPT / GPT-4', level: 95, icon: 'fas fa-robot' },
    { name: 'GitHub Copilot', level: 90, icon: 'fas fa-brain' },
    { name: 'Anthropic API', level: 88, icon: 'fas fa-microchip' },
    { name: 'OpenAI API', level: 85, icon: 'fas fa-microchip' },
    { name: 'LangChain', level: 75, icon: 'fas fa-link' }
  ]
};

// Projects Data
export const PROJECTS = [
  {
    id: 1,
    title: 'Enterprise ERP & HRM System',
    category: 'Next.js',
    shortDescription: 'Enterprise ERP & Human Resource Management platform built with Next.js, React.js, Express.js, Prisma, and PostgreSQL.',
    description: 'An enterprise-grade ERP & HRM software solution built with Next.js, React.js, Express.js, Prisma, and PostgreSQL to streamline human resource operations, employee lifecycle management, attendance & leave tracking, payroll processing, and role-based access control.',
    problem: 'Organizations struggled with fragmented spreadsheets and slow manual HR, attendance, and payroll approvals.',
    solution: 'Engineered modular Next.js & React.js interfaces backed by Express.js APIs, Prisma ORM, and PostgreSQL with clean role-based dashboards.',
    impact: 'Improved system performance by ~80% and accelerated enterprise client rollout by ~70%.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    technologies: ['Next.js', 'React.js', 'Express.js', 'Prisma', 'PostgreSQL'],
    liveUrl: 'https://quadbond.com',
    githubUrl: 'https://github.com/anwarhossen-dev',
    featured: true
  },
  {
    id: 2,
    title: 'Local Chef Bazaar',
    category: 'MERN Stack',
    shortDescription: 'Full-stack food marketplace connecting local chefs with customers via real-time order tracking and secure payments.',
    description: 'Local Chef Bazaar is a comprehensive full-stack e-commerce platform built with the MERN stack, designed to connect food enthusiasts with local chefs and authentic culinary experiences. This sophisticated web application features user authentication, secure payment processing, real-time order tracking, and an intuitive admin dashboard.',
    problem: 'Home-based chefs lacked a dedicated platform to manage menus, receive verified orders, and track deliveries without high third-party aggregator fees.',
    solution: 'Built a role-based MERN marketplace with JWT authentication, Stripe payment integration, live order status updates, and separate Chef/Admin dashboards.',
    impact: 'Streamlined end-to-end ordering from menu discovery to checkout, cutting manual order coordination and enabling real-time fulfillment.',
    image: 'https://i.ibb.co.com/h1VpLnWn/Biryani-2.jpg',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-chef-preparing-a-salad-in-the-kitchen-4623-large.mp4',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
    liveUrl: 'https://local-chef-bazaar-pied.vercel.app/',
    githubUrl: 'https://github.com/anwarhossen-dev/LocalChefBazaar',
    featured: true
  },
  {
    id: 3,
    title: 'ARTIFY Website',
    category: 'MERN Stack',
    shortDescription: 'Artist-focused artwork showcase & content moderation platform with role-based access, React, Node.js, and MongoDB.',
    description: 'ARTIFY is a full-stack creative artwork showcase and management platform. It enables artists to upload, categorize, and manage artworks with an admin dashboard for user, artwork, and content moderation with role-based access control.',
    problem: 'Creative professionals needed a dedicated platform to upload, categorize, moderate, and showcase artworks securely.',
    solution: 'Engineered a responsive React + Tailwind CSS interface backed by Node.js, Express.js, MongoDB, and Firebase role-based access.',
    impact: 'Delivered smooth gallery browsing, artwork approval workflows, and centralized content moderation.',
    image: 'https://i.ibb.co.com/Z18112hy/71-P4fmg-Nmj-L.jpg',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-graphic-designer-working-on-a-digital-tablet-4621-large.mp4',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Firebase', 'Tailwind CSS'],
    liveUrl: 'https://tubular-sundae-69af35.netlify.app',
    githubUrl: 'https://github.com/anwarhossen-dev/ARTIFY-client',
    featured: true
  },
  {
    id: 4,
    title: 'CareerTrack',
    category: 'Next.js',
    shortDescription: 'Full-stack student admission & document verification system powered by Next.js, TypeScript, Express, and PostgreSQL.',
    description: 'This project focuses on organizing and managing admission-related information in a structured and efficient way. It includes student personal details, academic background, document verification status, and admission progress tracking.',
    problem: 'Educational counselors tracked student applications across scattered spreadsheets, causing missed document deadlines and status confusion.',
    solution: 'Architected a full-stack Next.js + TypeScript frontend backed by an Express REST API, Prisma ORM, and PostgreSQL for structured workflow tracking.',
    impact: 'Centralized applicant profiles, document verification, and admission milestones into a single auditable dashboard.',
    image: 'https://i.ibb.co.com/fGQcbTWD/Screenshot-2026-08-05-212827.png',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hand-of-a-man-typing-on-a-computer-keyboard-40482-large.mp4',
    technologies: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma ORM'],
    liveUrl: 'https://careertrack-frontend-puce.vercel.app/',
    githubUrl: 'https://github.com/anwarhossen-dev/CareerTrack.git',
    featured: false
  },
  {
    id: 5,
    title: 'Emergency-Hotline',
    category: 'JavaScript',
    shortDescription: 'Rapid-access emergency response directory with geolocation support and multi-language crisis resources.',
    description: 'Emergency-Hotline is a comprehensive emergency response platform providing quick access to emergency services, medical assistance, and crisis support with real-time location tracking and multi-language support.',
    problem: 'Users in urgent situations struggle to locate verified emergency numbers and nearby response services quickly on mobile devices.',
    solution: 'Built a fast, accessible web app integrating browser Geolocation API with one-tap emergency contact actions.',
    impact: 'Reduced time-to-contact for critical medical, fire, and crisis helplines with clear mobile-first action cards.',
    image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=400&h=250&fit=crop',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-flashing-light-of-an-ambulance-car-in-the-night-42407-large.mp4',
    technologies: ['React', 'JavaScript', 'Geolocation API'],
    liveUrl: 'https://anwarhossen-dev.github.io/B12-A5-Emergency-Hotline',
    githubUrl: 'https://github.com/anwarhossen-dev/B12-A5-Emergency-Hotline',
    featured: false
  },
  {
    id: 7,
    title: 'Green-Earth',
    category: 'Frontend',
    shortDescription: 'Environmental sustainability platform featuring interactive data visualization and carbon footprint awareness tools.',
    description: 'Green-Earth is an innovative environmental awareness and sustainability platform dedicated to promoting eco-friendly practices and environmental conservation. This comprehensive web application features interactive environmental data visualization and carbon footprint calculators.',
    problem: 'Sustainability initiatives often fail to engage visitors when environmental impact data is presented as static text.',
    solution: 'Created an interactive React frontend with visual eco-metrics, tree-planting catalog filtering, and responsive cart workflows.',
    impact: 'Made environmental action measurable and engaging through interactive data cards and smooth user flows.',
    image: 'https://i.ibb.co.com/rGXZMmbW/Green.png',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-wind-turbines-on-a-sunny-day-43340-large.mp4',
    technologies: ['React', 'JavaScript', 'Data Visualization'],
    liveUrl: 'https://anwarhossen-dev.github.io/B12A06-Green-Earth',
    githubUrl: 'https://github.com/anwarhossen-dev/B12A06-Green-Earth',
    featured: false
  },
  {
    id: 6,
    title: 'Admission-info',
    category: 'ASP.NET',
    shortDescription: 'Structured student admission portal for managing academic records, verification status, and enrollment progress.',
    description: 'This project focuses on organizing and managing admission-related information in a structured and efficient way. It includes student personal details, academic background, document verification status, and admission progress tracking.',
    problem: 'Manual admission intake forms led to incomplete student records and slow verification cycles.',
    solution: 'Designed a structured Bootstrap 5 and JavaScript portal with validated intake fields and persistent progress tracking.',
    impact: 'Standardized student data collection and made verification status easy to audit at a glance.',
    image: 'https://i.ibb.co/5gtFGXHh/admission.png',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hand-of-a-man-typing-on-a-computer-keyboard-40482-large.mp4',
    technologies: ['JavaScript', 'Bootstrap 5', 'Local Storage'],
    liveUrl: 'https://anwarhossen-dev.github.io/Admission-info/',
    githubUrl: 'https://github.com/anwarhossen-dev/Admission-info',
    featured: false
  }
];

// Education Data
export const EDUCATION = [
  {
    degree: "Professional Web Development",
    institution: "Programming Hero",
    year: "2025",
    field: "Full-Stack Web Development (MERN Stack)",
    details: "Completed intensive full-stack web development training covering React.js, Next.js, Node.js, Express.js, MongoDB, authentication, and production deployment.",
    keywords: ["React.js", "Node.js", "MongoDB", "Express.js", "JavaScript ES6+", "REST APIs"],
    icon: "laptop_mac",
    bgColor: "from-blue-500/20 to-purple-500/20",
    borderColor: "border-blue-500/20",
    textColor: "text-blue-400"
  },
  {
    degree: "Diploma in Computer Science & Technology",
    institution: "AKK UCEP Polytechnic Institute",
    year: "2020 - 2024",
    field: "Computer Science & Software Engineering",
    details: "4-year engineering diploma (CGPA 3.41/4.00) focused on programming, data structures, algorithms, database management, and software engineering.",
    keywords: ["Programming", "Data Structures", "Algorithms", "Database Management", "Software Engineering"],
    icon: "engineering",
    bgColor: "from-green-500/20 to-teal-500/20",
    borderColor: "border-green-500/20",
    textColor: "text-emerald-400"
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Govt. Hazi Muhammad Mohsin College",
    year: "2019 - 2021",
    field: "Business Studies & Commerce",
    details: "Completed higher secondary education in Business Studies, building strong foundations in accounting, finance, economics, and analytical problem-solving.",
    keywords: ["Accounting", "Finance & Banking", "Business Studies", "Economics"],
    icon: "account_balance",
    bgColor: "from-orange-500/20 to-red-500/20",
    borderColor: "border-orange-500/20",
    textColor: "text-orange-400"
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Sanowara Islam Boys' High School",
    year: "2017 - 2018",
    field: "Business Studies",
    details: "Completed secondary education in Business Studies with solid fundamentals in mathematics, business principles, and general science.",
    keywords: ["Mathematics", "Business Studies", "General Science", "English"],
    icon: "school",
    bgColor: "from-purple-500/20 to-pink-500/20",
    borderColor: "border-purple-500/20",
    textColor: "text-purple-400"
  }
];

// Experience Data
export const EXPERIENCE = [
  {
    title: "Jr. Programmer",
    company: "Genuine Technology & Research Ltd.",
    period: "Jan 2025 - Present",
    type: "Full-time",
    location: "On-site",
    description: "Developing and maintaining web applications using ASP.NET Core and MS SQL Server. Working with modern .NET technologies to build scalable enterprise applications and optimize database performance.",
    responsibilities: [
      "Developed 15+ ASP.NET Core web applications with clean architecture",
      "Designed and optimized MS SQL Server databases for improved performance",
      "Implemented RESTful APIs using ASP.NET Core Web API",
      "Improved application performance by 80% through code optimization and database tuning",
      "Collaborated with cross-functional teams using Agile methodologies"
    ],
    technologies: ["ASP.NET Core", "C#", "MS SQL Server", "Entity Framework", "Azure", "REST APIs"],
    icon: "work_outline"
  },
  {
    title: "Web Developer Intern",
    company: "Genuine Technology & Research Ltd.",
    period: "Sep 2024 - Dec 2024",
    type: "Internship",
    location: "On-site",
    description: "Gained hands-on experience in full-stack web development with focus on .NET technologies. Worked on client projects and learned industry best practices in ASP.NET development.",
    responsibilities: [
      "Developed 5+ client websites using ASP.NET Core MVC",
      "Created and maintained MS SQL Server databases",
      "Implemented user authentication and authorization systems",
      "Participated in code reviews and learned .NET best practices",
      "Learned version control with Git and Azure DevOps"
    ],
    technologies: ["ASP.NET Core", "C#", "MS SQL Server", "HTML", "CSS", "JavaScript", "Git"],
    icon: "code"
  }
];

// Services Data
export const SERVICES = [
  {
    id: 1,
    title: "Software & Web Development",
    description: "Building robust, scalable full-stack applications and enterprise solutions tailored to modern business requirements.",
    icon: "layers",
    color: "from-blue-500 to-cyan-500",
    features: [
      "Database Development",
      "Cloud Application Development",
      "Enterprise Content Management",
      "Application Development",
      "Financial Accounting",
      "SaaS Development",
      "Custom Software Development",
      "Commercial Real Estate",
      "Web Development"
    ],
    badge: "Development",
    metrics: [
      { label: "Projects Delivered", value: "15+" },
      { label: "Performance Boost", value: "80%" }
    ],
    ctaText: "Inquire Development",
    ctaHref: "#contact"
  },
  {
    id: 2,
    title: "AI Integration",
    description: "Transforming traditional workflows with AI power. I specialize in integrating LLMs, building AI-driven chatbots, and automating engineering tasks.",
    icon: "psychology",
    color: "from-purple-500 to-indigo-500",
    features: ["Chatbot Development", "AI Automation & Agents", "Prompt Engineering & LLMs"],
    badge: "Next Gen",
    metrics: [
      { label: "Agents Configured", value: "10+" },
      { label: "Workflows Automated", value: "85%" }
    ],
    ctaText: "Consult AI Solutions",
    ctaHref: "#contact"
  },
  {
    id: 3,
    title: "DevOps & Cloud",
    description: "Ensuring high availability and performance through modern DevOps practices. From CI/CD pipelines to cloud deployment on Azure and Vercel.",
    icon: "cloud_done",
    color: "from-orange-500 to-red-500",
    features: ["CI/CD Pipelines", "Docker Containerization", "Cloud Hosting & Deploy"],
    badge: "Cloud Certified",
    metrics: [
      { label: "Average Uptime", value: "99.9%" },
      { label: "Deployment Speed", value: "3x Faster" }
    ],
    ctaText: "Optimize Pipeline",
    ctaHref: "#contact"
  }
];

// Testimonials Data
export const TESTIMONIALS = [
  {
    name: "Alex Johnson",
    role: "CEO at TechFlow",
    content: "Anwar is an exceptional developer who truly understands the balance between aesthetics and functionality. His AI integration work saved our team hundreds of hours.",
    image: "https://i.pravatar.cc/150?u=alex",
    rating: 5
  },
  {
    name: "Sarah Miller",
    role: "Project Manager",
    content: "Working with MD. Anwar Hossen was a breeze. He delivered our complex ASP.NET project ahead of schedule and with impeccable code quality.",
    image: "https://i.pravatar.cc/150?u=sarah",
    rating: 5
  },
  {
    name: "David Chen",
    role: "Startup Founder",
    content: "The MERN stack application Anwar built for us is fast, responsive, and secure. His attention to detail in the UI/UX is what sets him apart.",
    image: "https://i.pravatar.cc/150?u=david",
    rating: 5
  }
];

// Certificates & Awards Data
export const CERTIFICATES = [
  {
    title: 'MERN Stack Web Development Specialization',
    issuer: 'Programming Hero',
    date: '2025',
    statusLabel: 'Certified',
    image: '/certificates/cert_phero.png',
    icon: 'fas fa-graduation-cap',
    color: 'from-blue-500 to-cyan-500',
    credentialUrl: '/certificate_anwar.pdf',
    description: 'Comprehensive specialization covering React, Node.js, Express, MongoDB, Firebase Authentication, and advanced state management.',
    features: ['React', 'Node.js', 'Express', 'MongoDB']
  },
  {
    title: 'ASP.NET Core & C# Web Development',
    issuer: 'freeCodeCamp / Microsoft',
    date: '13-April-2025',
    statusLabel: 'Verified',
    image: '/certificates/cert_microsoft.png',
    icon: 'fas fa-award',
    color: 'from-purple-500 to-indigo-500',
    credentialUrl: 'https://www.freecodecamp.org/certification/fcce202fee5-13de-4218-84e2-1b931dae5a35/foundational-c-sharp-with-microsoft',
    description: 'Deep dive into ASP.NET Core MVC, Web API, Entity Framework Core, SQL Server, Repository Pattern, and Clean Architecture.',
    features: ['ASP.NET Core', 'Web API', 'EF Core', 'Clean Architecture']
  },
  {
    title: 'Laravel PHP Development',
    issuer: 'Creative IT Institute',
    date: '04 February, 2025',
    statusLabel: 'Recognized',
    image: '/certificates/cert_creativeit.png',
    icon: 'fab fa-laravel',
    color: 'from-red-500 to-orange-500',
    credentialUrl: '/certificate-anwar.pdf',
    description: 'Hands-on training in Laravel, PHP, MySQL, MVC, REST API, Authentication, CRUD operations, Eloquent ORM, and Blade.',
    features: ['Laravel', 'Eloquent', 'Blade', 'REST API']
  },
  {
    title: 'Web Development, NTVQF Level-IV',
    issuer: 'Bangladesh Technical Education Board (BTEB)',
    date: '29 March, 2024',
    statusLabel: 'Board Certified',
    image: '/certificates/cert_bteb_level4.png',
    icon: 'fas fa-award',
    color: 'from-blue-500 to-cyan-500',
    credentialUrl: '/anwarhossen.pdf',
    description: 'National Skill Certificate-IV in Web Development under NTVQF framework.',
    features: ['HTML/CSS', 'JavaScript', 'UI/UX', 'Deployment']
  },
  {
    title: 'IT Support Technician, NTVQF Level-I',
    issuer: 'Bangladesh Technical Education Board (BTEB)',
    date: '09 June, 2023',
    statusLabel: 'Credentialed',
    image: '/certificates/cert_bteb_level1.png',
    icon: 'fas fa-laptop-medical',
    color: 'from-cyan-500 to-blue-500',
    credentialUrl: '/anwarhossen1.pdf',
    description: 'National Skill Certificate-I in IT Support Technician under NTVQF framework.',
    features: ['Hardware', 'Office Apps', 'Email Systems', 'Support Fundamentals']
  }
];

// FAQ Data
export const FAQS = [
  {
    question: "What is your primary tech stack?",
    answer: "I specialize in the MERN stack (MongoDB, Express, React, Node.js) and ASP.NET Core for enterprise-level applications."
  },
  {
    question: "Are you available for freelance projects?",
    answer: "Yes! I'm always open to discussing new projects and collaborations. Feel free to reach out via the contact section."
  },
  {
    question: "Do you offer post-launch support?",
    answer: "Absolutely. I provide ongoing maintenance, bug fixes, and updates to ensure your application continues to run smoothly."
  }
];