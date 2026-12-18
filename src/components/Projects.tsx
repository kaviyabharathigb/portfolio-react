import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type Project = {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  tech: string[];
  description: string;
  sourceUrl?: string;
};

const projects: Project[] = [
  {
    id: "01",
    title: "Twellr – Admin Portal",
    subtitle: "Centralized Management System",
    duration: "Ongoing",
    tech: ["Django", "NestJS", "Next.js", "PostgreSQL"],
    description: "Architected Django microservices and a NestJS API Gateway for centralized product, service, and vendor administration.",
  },
  {
    id: "02",
    title: "Twellr – AI Marketplace",
    subtitle: "Beauty & Wellness Platform (UAE)",
    duration: "2 months",
    tech: ["Next.js", "Flask", "PostgreSQL", "Strapi CMS"],
    description: "Built an AI-powered beauty and wellness marketplace with service bookings, shopping carts, multilingual content, transactions, and skin and hair analysis APIs.",
  },
  {
    id: "03",
    title: "Twellr B2B Platform",
    subtitle: "Enterprise B2B Ecommerce",
    duration: "2 months",
    tech: ["Django", "NestJS", "Next.js", "AWS Cognito"],
    description: "Implemented backend services for bulk purchases, wholesale catalogs, corporate service management, and role-based access control.",
  },
  {
    id: "04",
    title: "Edsward",
    subtitle: "AI Document Redaction Platform",
    duration: "2 months",
    tech: ["Spring Boot", "Nuxt 3", "Vue 3", "PostgreSQL"],
    description: "Implemented AI-assisted PII identification and document masking, secured with Keycloak SSO and granular access permissions.",
  },
  {
    id: "05",
    title: "BioArt",
    subtitle: "E-commerce Website",
    duration: "5 months",
    tech: ["Django", "Node.js", "PostgreSQL", "Strapi CMS"],
    description: "Built product catalog, purchase, and transaction services; integrated Strapi, Mailchimp, and PDF invoice generation.",
  },
  {
    id: "06",
    title: "ATS",
    subtitle: "HR Recruitment Automation",
    duration: "4 months",
    tech: ["React.js", "Oracle APEX", "PL/SQL", "Gemini AI"],
    description: "Integrated Generative AI for candidate skill, experience, and certification extraction; enhanced recruiter dashboards and hiring reports.",
  },
  {
    id: "07",
    title: "Branston Supplier Portal",
    subtitle: "Supply Chain Platform",
    duration: "1.5 years",
    tech: ["Angular 14", "Node.js", "Express.js", "MySQL"],
    description: "Implemented a B2B supplier portal with JWT authentication, inventory tracking, and supply chain visibility.",
  },
  {
    id: "08",
    title: "SurfaceAI",
    subtitle: "AI Product Platform",
    duration: "8 months",
    tech: ["Electron.js", "Python", "SQLite"],
    description: "Upgraded the desktop framework and improved local data management across operating systems.",
  },
  {
    id: "09",
    title: "iAgami Website",
    subtitle: "Corporate Website",
    duration: "2 months",
    tech: ["WordPress", "PHP", "HTML", "CSS"],
    description: "Worked on website caching, Core Web Vitals, content accessibility, and search engine visibility.",
  },
  {
    id: "10",
    title: "HarvestEye",
    subtitle: "AgriTech Dashboard",
    duration: "1.2 years",
    tech: ["Angular", "Python (Django)", "MySQL"],
    description: "Delivered real-time IoT dashboards and optimized database queries for agricultural sensor analytics.",
  },
  {
    id: "11",
    title: "KAIRA",
    subtitle: "Independent Product · AI Operations Copilot",
    duration: "Independent",
    tech: ["React", "FastAPI", "Gemini API", "PostgreSQL", "Chroma", "pgvector", "FastMCP", "Docker"],
    description: "Independently built an AI operations assistant with RAG document search and source citations, bounded MCP-powered incident investigation, and human-approved support workflows.",
    sourceUrl: "https://github.com/kaviyabharathigb/Enterprise-ai-assistant",
  },
];

const featured = projects.filter(p => ["11", "02", "10"].includes(p.id)).reverse();
const archive = projects.filter(p => !featured.includes(p));

function Work({ project }: { project: Project }) {
  return (
    <motion.article className="work" initial={useReducedMotion() ? false : { opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" }}>
      <div>
        <p className="eyebrow">{project.subtitle}</p>
        <h3>{project.title}</h3>
        <small>{project.duration}</small>
      </div>
      <div>
        <p>{project.description}</p>
        <ul className="flex flex-wrap gap-2 mt-5">{project.tech.map(t => <li key={t}>{t}</li>)}</ul>
        {project.sourceUrl && <a className="inline-flex items-center gap-2 mt-6 font-semibold text-primary" href={project.sourceUrl}>View on GitHub <ArrowUpRight size={17}/></a>}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="frame">
      <h2>Selected work<span>.</span></h2>
      {featured.map(project => <Work key={project.id} project={project}/>)}
      <details>
        <summary className="cursor-pointer py-6 font-semibold text-primary">More projects ({archive.length})</summary>
        {archive.map(project => <Work key={project.id} project={project}/>)}
      </details>
    </section>
  );
}
