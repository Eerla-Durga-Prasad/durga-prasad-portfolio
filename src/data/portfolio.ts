export interface SkillItem {
  id: string;
  name: string;
  iconKey: string;
  summary: string;
  accent?: "ember" | "blue" | "violet" | "lime";
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  techStack: string[];
  badge?: string;
  href: string;
  linkLabel: string;
  featured?: boolean;
}

export interface AchievementItem {
  id: string;
  numericTarget: number;
  prefix?: string;
  suffix?: string;
  displayFallback: string;
  label: string;
  detail: string;
  variant: "dark" | "ember" | "light";
}

export interface TimelineItem {
  id: string;
  period: string;
  type: "Education" | "Certification" | "Workshop";
  title: string;
  organization: string;
  highlight?: string;
  description: string;
}

export const PORTFOLIO_DATA = {
  brand: {
    initials: "EDP",
    fullName: "EERLA DURGA PRASAD",
    shortName: "Eerla Durga Prasad",
    role: "Full Stack Developer | React.js | Next.js | TypeScript",
    tagline: "I build fast, responsive web apps and AI-powered projects.",
    siteUrl: "https://eerla-durga-prasad.vercel.app",
    profileImage: "/profile.jpg",
    resumePath: "/resume.pdf",
  },

  navLinks: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Achievements", href: "#achievements" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],

  heroStats: [
    { value: "05", label: "Projects Built" },
    { value: "95%", label: "Python Certified" },
    { value: "3rd", label: "Hackathon Prize" },
  ],

  about: {
    sectionNumber: "[01]",
    heading: "CRAFTING RELIABLE WEB EXPERIENCES.",
    summary:
      "Final-year B.Tech Artificial Intelligence and Machine Learning student and aspiring Full Stack Developer with hands-on experience building and deploying responsive web applications using React.js, Next.js, TypeScript, Supabase, and PostgreSQL. Strong interest in developing reliable, scalable, and user-friendly software solutions.",
    highlights: [
      { label: "Degree", value: "B.Tech AI & ML (2023–2027)" },
      { label: "Focus", value: "Full Stack & Offline-First Web" },
      { label: "Core Stack", value: "React.js · Next.js · TypeScript" },
    ],
  },

  skillsSection: {
    sectionNumber: "[02]",
    heading: "TECHNICAL SKILLS.",
    hint: "Select any skill to inspect how I use it.",
    groups: [
      {
        id: "languages",
        index: "01",
        title: "Languages",
        skills: [
          {
            id: "javascript",
            name: "JavaScript",
            iconKey: "javascript",
            summary: "The language I use to build interactive web apps.",
            accent: "ember",
          },
          {
            id: "typescript",
            name: "TypeScript",
            iconKey: "typescript",
            summary: "Typed JavaScript that keeps my React and Next.js code safe.",
            accent: "blue",
          },
          {
            id: "python",
            name: "Python",
            iconKey: "python",
            summary: "Core language from my AI and ML studies; Python certified with 95%.",
            accent: "lime",
          },
          {
            id: "sql",
            name: "SQL",
            iconKey: "sql",
            summary: "Querying and designing relational data in PostgreSQL.",
            accent: "violet",
          },
        ],
      },
      {
        id: "frontend",
        index: "02",
        title: "Frontend",
        skills: [
          {
            id: "html5",
            name: "HTML5",
            iconKey: "html5",
            summary: "Semantic structure for every page I build.",
            accent: "ember",
          },
          {
            id: "css3",
            name: "CSS3",
            iconKey: "css3",
            summary: "Responsive layouts, animations and modern styling.",
            accent: "blue",
          },
          {
            id: "react",
            name: "React.js",
            iconKey: "react",
            summary: "Component-based UIs for fast single-page apps.",
            accent: "blue",
          },
          {
            id: "nextjs",
            name: "Next.js",
            iconKey: "nextjs",
            summary: "Full-stack React framework for SEO-friendly, fast sites.",
            accent: "violet",
          },
          {
            id: "vite",
            name: "Vite",
            iconKey: "vite",
            summary: "Lightning-fast dev server and build tool.",
            accent: "violet",
          },
          {
            id: "tailwind",
            name: "Tailwind CSS",
            iconKey: "tailwind",
            summary: "Utility-first CSS for quick, consistent design.",
            accent: "blue",
          },
          {
            id: "framer-motion",
            name: "Framer Motion",
            iconKey: "framer",
            summary: "Smooth, declarative animations in React.",
            accent: "ember",
          },
        ],
      },
      {
        id: "backend-db",
        index: "03",
        title: "Backend and Database",
        skills: [
          {
            id: "supabase",
            name: "Supabase",
            iconKey: "supabase",
            summary: "Backend as a service: database, auth and cloud sync.",
            accent: "lime",
          },
          {
            id: "postgresql",
            name: "PostgreSQL",
            iconKey: "postgresql",
            summary: "Reliable relational database for my app data.",
            accent: "blue",
          },
          {
            id: "rest-api",
            name: "REST API Integration",
            iconKey: "api",
            summary: "Connecting front end and back end through APIs.",
            accent: "ember",
          },
          {
            id: "nodejs",
            name: "Node.js",
            iconKey: "nodejs",
            summary:
              "JavaScript runtime for running server-side code and building backend APIs.",
            accent: "lime",
          },
          {
            id: "auth",
            name: "Authentication",
            iconKey: "auth",
            summary: "Secure sign-in and user sessions.",
            accent: "violet",
          },
        ],
      },
      {
        id: "offline-pwa",
        index: "04",
        title: "Offline and PWA",
        skills: [
          {
            id: "indexeddb",
            name: "IndexedDB / Dexie.js",
            iconKey: "database",
            summary: "Browser storage that lets my apps work offline.",
            accent: "ember",
          },
          {
            id: "pwa",
            name: "PWA",
            iconKey: "pwa",
            summary: "Installable web apps that feel native.",
            accent: "blue",
          },
          {
            id: "workbox",
            name: "Workbox",
            iconKey: "workbox",
            summary: "Service-worker tooling for caching and offline support.",
            accent: "lime",
          },
        ],
      },
      {
        id: "aiml",
        index: "05",
        title: "AI/ML",
        skills: [
          {
            id: "tensorflow",
            name: "TensorFlow.js",
            iconKey: "tensorflow",
            summary: "Running machine learning models in the browser.",
            accent: "ember",
          },
          {
            id: "faceapi",
            name: "face-api.js",
            iconKey: "face",
            summary: "Face detection and recognition in JavaScript.",
            accent: "violet",
          },
        ],
      },
      {
        id: "tools",
        index: "06",
        title: "Tools",
        skills: [
          {
            id: "git",
            name: "Git",
            iconKey: "git",
            summary: "Version control for every project.",
            accent: "ember",
          },
          {
            id: "github",
            name: "GitHub",
            iconKey: "github",
            summary: "Hosting code and collaborating.",
            accent: "violet",
          },
          {
            id: "vscode",
            name: "VS Code",
            iconKey: "vscode",
            summary: "My main code editor.",
            accent: "blue",
          },
          {
            id: "vercel",
            name: "Vercel",
            iconKey: "vercel",
            summary: "One-click deployment for my live sites.",
            accent: "lime",
          },
        ],
      },
    ] satisfies SkillGroup[],
  },

  projectsSection: {
    sectionNumber: "[03]",
    heading: "SELECTED PROJECTS.",
    projects: [
      {
        id: "kept",
        index: "01",
        title: "Kept",
        subtitle: "Offline-First Household Grocery & Meal Planner",
        description:
          "It lets families organize grocery lists, plan daily meals and collaborate, with offline-first storage and cloud sync.",
        techStack: [
          "React.js",
          "TypeScript",
          "Vite",
          "Tailwind CSS",
          "Dexie.js",
          "IndexedDB",
          "PWA",
          "Workbox",
          "Supabase",
          "PostgreSQL",
          "Node.js",
        ],
        badge: "3rd Prize + ₹10,000 at a hackathon",
        href: "https://github.com/Eerla-Durga-Prasad/kepvra.git",
        linkLabel: "View Repository",
        featured: true,
      },
      {
        id: "satish-photography",
        index: "02",
        title: "Satish Photography",
        subtitle: "Photography Business Website",
        description:
          "A production photography business website featuring curated portfolios, service showcases, and client booking workflows.",
        techStack: [
          "Next.js 15",
          "React 19",
          "TypeScript",
          "Tailwind CSS",
          "Supabase",
          "Framer Motion",
          "Node.js",
        ],
        href: "https://www.satishphotography.com/",
        linkLabel: "Visit Live Site",
        featured: true,
      },
      {
        id: "face-recognition",
        index: "03",
        title: "AI Face Recognition & Attendance System",
        subtitle: "Browser-Based Biometric Attendance",
        description:
          "A browser-based face recognition application built for automated attendance tracking directly on the client.",
        techStack: ["JavaScript", "face-api.js", "TensorFlow.js"],
        href: "https://github.com/Eerla-Durga-Prasad/AI-Face-Recognization-System.git",
        linkLabel: "View Repository",
      },
      {
        id: "wedding-card",
        index: "04",
        title: "Wedding Invitation Web Card",
        subtitle: "Animated Digital Invitation",
        description:
          "An animated, mobile-responsive digital invitation crafted for seamless viewing across smartphones and desktops.",
        techStack: ["Animated UI", "Mobile-Responsive", "Digital Invitation"],
        href: "https://rajesh-priyanka-forever.vercel.app/",
        linkLabel: "Visit Live Site",
      },
      {
        id: "rakshabandhan",
        index: "05",
        title: "Rakshabandhan Surprise Website",
        subtitle: "Interactive Celebration Experience",
        description:
          "An interactive celebration site built with playful animations and instant QR-code access.",
        techStack: ["Interactive Experience", "Animations", "QR-Code Access"],
        href: "https://rakshabandhan-love.vercel.app/",
        linkLabel: "Visit Live Site",
      },
    ] satisfies ProjectItem[],
  },

  achievementsSection: {
    sectionNumber: "[04]",
    heading: "MILESTONES & METRICS.",
    items: [
      {
        id: "hackathon-rank",
        numericTarget: 3,
        suffix: "rd",
        displayFallback: "3rd",
        label: "Hackathon Prize",
        detail: "Awarded for Kept — Offline-First Household Grocery & Meal Planner",
        variant: "ember",
      },
      {
        id: "cash-prize",
        numericTarget: 10000,
        prefix: "₹",
        displayFallback: "₹10,000",
        label: "Cash Prize",
        detail: "Hackathon recognition for offline-first architecture & execution",
        variant: "light",
      },
      {
        id: "python-score",
        numericTarget: 95,
        suffix: "%",
        displayFallback: "95%",
        label: "Python Certification",
        detail: "OneRoadmap Python Certification (September 2026)",
        variant: "dark",
      },
      {
        id: "projects-built",
        numericTarget: 5,
        displayFallback: "5",
        label: "Projects Built",
        detail: "Spanning Full Stack, PWA, AI/ML, and interactive web apps",
        variant: "dark",
      },
    ] satisfies AchievementItem[],
  },

  educationSection: {
    sectionNumber: "[05]",
    heading: "EDUCATION & CERTIFICATIONS.",
    timeline: [
      {
        id: "btech",
        period: "2023 – 2027",
        type: "Education",
        title: "B.Tech in Artificial Intelligence and Machine Learning",
        organization: "Sree Vahini Institute of Science and Technology,Tiruvuru, Krishna",
        highlight: "Final-Year Student",
        description:
          "Undergraduate engineering program focused on Artificial Intelligence, Machine Learning, algorithms, and software systems.",
      },
      {
        id: "python-cert",
        period: "September 2026",
        type: "Certification",
        title: "Python Certification",
        organization: "OneRoadmap",
        highlight: "95% Score",
        description:
          "Earned 95% score validating strong Python programming fundamentals and problem-solving skills.",
      },
      {
        id: "genai-workshop",
        period: "October 2025",
        type: "Workshop",
        title: "Generative AI Workshop",
        organization:
          "My Career Technologies & Sree Vahini Institute of Science and Technology",
        highlight: "3-Day Offline",
        description:
          "Intensive 3-day offline hands-on workshop exploring Generative AI concepts and practical workflows.",
      },
    ] satisfies TimelineItem[],
  },

  contactSection: {
    sectionNumber: "[06]",
    heading: "LET'S WORK TOGETHER",
    subheading:
      "Open to Full Stack Developer roles, internships, and collaborative web projects.",
    email: "erlaprasad3@gmail.com",
    phone: "+91 8125837854",
    linkedin: "https://linkedin.com/in/eerla-durga-prasad-8708742a5",
    github: "https://github.com/Eerla-Durga-Prasad",
  },

  footer: {
    copyright: "© 2026 Eerla Durga Prasad",
    outlinedName: "EERLA DURGA PRASAD",
  },
} as const;
