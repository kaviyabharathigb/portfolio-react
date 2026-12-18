export type Project = {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  tech: string[];
  description: string;
  sourceUrl?: string;
};

export const projects: Project[] = [
  {
    id: "01",
    title: "Twellr – Admin Portal",
    subtitle: "Centralized Management System",
    duration: "Ongoing",
    tech: ["Django", "NestJS", "Next.js", "PostgreSQL"],
    description:
      "Architected Django microservices and a NestJS API Gateway for centralized product, service, and vendor administration.",
  },
  {
    id: "02",
    title: "Twellr – AI Marketplace",
    subtitle: "Beauty & Wellness Platform (UAE)",
    duration: "2 months",
    tech: ["Next.js", "Flask", "PostgreSQL", "Strapi CMS"],
    description:
      "Built an AI-powered beauty and wellness marketplace with service bookings, shopping carts, multilingual content, transactions, and skin and hair analysis APIs.",
  },
  {
    id: "03",
    title: "Twellr B2B Platform",
    subtitle: "Enterprise B2B Ecommerce",
    duration: "2 months",
    tech: ["Django", "NestJS", "Next.js", "AWS Cognito"],
    description:
      "Implemented backend services for bulk purchases, wholesale catalogs, corporate service management, and role-based access control.",
  },
  {
    id: "04",
    title: "Edsward",
    subtitle: "AI Document Redaction Platform",
    duration: "2 months",
    tech: ["Spring Boot", "Nuxt 3", "Vue 3", "PostgreSQL"],
    description:
      "Implemented AI-assisted PII identification and document masking, secured with Keycloak SSO and granular access permissions.",
  },
  {
    id: "05",
    title: "BioArt",
    subtitle: "E-commerce Website",
    duration: "5 months",
    tech: ["Django", "Node.js", "PostgreSQL", "Strapi CMS"],
    description:
      "Built product catalog, purchase, and transaction services; integrated Strapi, Mailchimp, and PDF invoice generation.",
  },
  {
    id: "06",
    title: "AI ATS Platform",
    subtitle: "HR Recruitment Automation",
    duration: "4 months",
    tech: ["React.js", "Node.js", "Oracle APEX", "PL/SQL", "Gemini AI"],
    description:
      "Integrated Generative AI for candidate skill, experience, and certification extraction; enhanced recruiter dashboards and hiring reports.",
  },
  {
    id: "07",
    title: "Branston Supplier Portal",
    subtitle: "Supply Chain Platform",
    duration: "1.5 years",
    tech: ["Angular 14", "Node.js", "Express.js", "MySQL"],
    description:
      "Implemented a B2B supplier portal with JWT authentication, inventory tracking, and supply chain visibility.",
  },
  {
    id: "08",
    title: "SurfaceAI",
    subtitle: "AI Product Platform",
    duration: "8 months",
    tech: ["Electron.js", "Python", "SQLite"],
    description:
      "Upgraded the desktop framework and improved local data management across operating systems.",
  },
  {
    id: "09",
    title: "iAgami Website",
    subtitle: "Corporate Website",
    duration: "2 months",
    tech: ["WordPress", "PHP", "HTML", "CSS"],
    description:
      "Worked on website caching, Core Web Vitals, content accessibility, and search engine visibility.",
  },
  {
    id: "10",
    title: "HarvestEye",
    subtitle: "AgriTech Dashboard",
    duration: "1.2 years",
    tech: ["Angular", "Python (Django)", "MySQL"],
    description:
      "Delivered real-time IoT dashboards and optimized database queries for agricultural sensor analytics.",
  },
  {
    id: "11",
    title: "KAIRA",
    subtitle: "Independent Product · AI Operations Copilot",
    duration: "Independent",
    tech: [
      "React",
      "FastAPI",
      "Gemini API",
      "PostgreSQL",
      "Chroma",
      "pgvector",
      "FastMCP",
      "Docker",
    ],
    description:
      "Independently built an AI operations assistant with RAG document search and source citations, bounded MCP-powered incident investigation, and human-approved support workflows.",
    sourceUrl: "https://github.com/kaviyabharathigb/Enterprise-ai-assistant",
  },
];

export const experiences = [
  {
    title: "Full Stack Developer",
    company: "iAgami Technologies Pvt Ltd",
    period: "Apr 2024 – Dec 2026",
    duration: "2 years 8 months",
    tech: [
      "Python",
      "Django",
      "Node.js",
      "NestJS",
      "Next.js",
      "Gemini AI",
      "AWS Cognito",
      "FastMCP",
      "WordPress",
    ],
    highlights: [
      "Built full-stack solutions for ecommerce, recruitment, wellness, and enterprise applications using REST APIs and microservices.",
      "Integrated Gemini AI for resume parsing, candidate skill extraction, and candidate-job matching.",
      "Configured AWS Cognito authentication and social login for secure user access.",
      "Automated invoice generation and email marketing; enhanced vendor onboarding and wholesale catalog administration.",
      "Contributed to the corporate website using WordPress, PHP, HTML, and CSS.",
      "Prototyped a Python/FastMCP server-client connecting AI applications with internal APIs.",
    ],
    color: "bg-primary text-primary-foreground",
  },
  {
    title: "Junior Full Stack Developer",
    company: "B-Sec Technologies Pvt Ltd",
    period: "Jan 2022 – Apr 2024",
    duration: "2 years 3 months",
    tech: ["Angular", "Django", "Python", "Electron.js", "MySQL", "Bitbucket"],
    highlights: [
      "Created reusable Angular components and Django REST APIs for enterprise analytics, system monitoring, and automated reporting.",
      "Optimized database queries and legacy application logic to improve response times and backend performance.",
      "Upgraded Electron.js desktop applications and resolved cross-platform stability issues.",
      "Improved purchase fulfillment workflows through supplier collaboration and inventory management.",
      "Diagnosed Python memory leaks and optimized backend service execution.",
      "Mentored 3+ developers, conducted Bitbucket code reviews, and collaborated with QA on production releases.",
    ],
    color: "bg-foreground text-background",
  },
];

export const profile = {
  name: "Kaviya Bharathi Balaji",
  location: "Tamil Nadu, India",
  email: "kaviyabharathi67@gmail.com",
  phone: "+918610989178",
  github: "https://github.com/kaviyabharathigb",
  linkedin: "https://linkedin.com/in/kaviyabharathi-balaji",
  resume: "/resume/Kaviya_Bharathi_Balaji_B.pdf",
  form: "https://formspree.io/f/mvzqwbnj",
  bio: "I build SaaS and enterprise applications with Python and Django. I also created Kaira, an AI copilot for operations teams.",
  product:
    "I built Kaira independently to explore how AI can help operations teams investigate incidents while keeping people in control of decisions.",
  education: [
    "M.Sc. in Physics",
    "STET Women's College, Tamil Nadu",
    "2019 – 2021",
  ],
  courses: ["The Complete Python Bootcamp", "Master Electron: Desktop Apps"],
};

export const sections = ["Intro", "About", "Stack", "Work", "Contact"];
export const categories = [
  ["Frontend", "React", "Next.js", "Angular", "Vue", "Nuxt 3", "TypeScript"],
  ["Backend", "Node.js", "NestJS", "Python", "Django", "FastAPI", "Flask"],
  [
    "Database",
    "PostgreSQL",
    "MongoDB",
    "MySQL",
    "SQLite",
    "pgvector",
    "Chroma",
  ],
  ["AI / ML", "LLMs", "Gemini", "RAG", "MCP", "Embeddings", "AI Agents"],
  [
    "Cloud & tools",
    "AWS Cognito",
    "Docker",
    "Git",
    "Bitbucket",
    "Compose",
    "Vite",
  ],
  ["Engineering", "REST APIs", "Microservices", "FastMCP", "Semantic search"],
];

export interface Study {
  overview: string;
  challenge: string;
  solution: string;
  screenshots?: { src: string; alt: string }[];
  demo?: string;
}
export const studies: Record<string, Study> = {
  "06": {
    overview:
      "An applicant tracking system for recruiters reviewing résumés and reporting on hiring.",
    challenge:
      "Skills and qualifications appear in different places across résumés.",
    solution:
      "Use Gemini to extract skills, experience and certifications into consistent fields for recruiters.",
  },
  "11": {
    overview:
      "An operations copilot that searches documentation and helps investigate support incidents.",
    challenge: "Support teams need to verify an AI answer before acting on it.",
    solution:
      "Cite retrieved documents, limit the tools available during an investigation and require approval for support actions.",
  },
  "02": {
    overview:
      "A multilingual beauty and wellness marketplace for customers in the UAE.",
    challenge:
      "A customer may need to book a service, buy products and review skin or hair analysis in the same visit.",
    solution:
      "Bring booking, cart and payment flows together with localized content and analysis APIs.",
  },
  "10": {
    overview: "A live view of agricultural sensor readings for harvest teams.",
    challenge:
      "A real-time dashboard depends on responsive queries as sensor readings accumulate.",
    solution:
      "Optimize database queries behind the Django services feeding the Angular dashboard.",
  },
  "01": {
    overview: "A shared workspace for marketplace administrators.",
    challenge: "Product, vendor and service records span multiple services.",
    solution:
      "Route administration through a NestJS gateway backed by Django services.",
  },
  "03": {
    overview: "A wholesale platform for business customers.",
    challenge:
      "Bulk orders and corporate services require different permissions.",
    solution:
      "Apply role-based access controls across purchase and catalog services.",
  },
  "04": {
    overview: "A document review tool for masking personal information.",
    challenge:
      "Reviewers need to locate sensitive data while restricting document access.",
    solution:
      "Combine AI-assisted identification with granular permissions and Keycloak sign-in.",
  },
  "05": {
    overview:
      "An online storefront with integrated content and order management.",
    challenge:
      "Purchases need to connect to invoices and customer communication.",
    solution: "Connect transaction services to PDF generation and Mailchimp.",
  },
  "07": {
    overview: "A workspace for suppliers and purchasing teams.",
    challenge:
      "Teams need visibility into stock without exposing private supplier data.",
    solution:
      "Provide authenticated inventory views through a JWT-protected portal.",
  },
  "08": {
    overview: "A desktop AI product running on multiple operating systems.",
    challenge:
      "Desktop framework changes affect local data and application stability.",
    solution:
      "Upgrade Electron and refine cross-platform SQLite data handling.",
  },
  "09": {
    overview: "A corporate web presence for iAgami.",
    challenge: "Content must load quickly and remain easy to find.",
    solution: "Improve caching, page accessibility and search visibility.",
  },
};
