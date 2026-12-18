import { motion } from "framer-motion";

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

const Projects = () => {
  return (
    <section id="projects" className="relative w-full py-32 px-6 bg-background">
      <div className="max-w-[1400px] mx-auto w-full">

        {/* Section Header */}
        <motion.div
          className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div>
            <h2 className="font-sans text-4xl md:text-6xl font-black tracking-tighter uppercase mb-4">
              what i've built
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl">
              A curated selection of technical work across enterprise, AI, and ecommerce platforms.
            </p>
          </div>
          <p className="text-muted-foreground font-bold text-lg">{projects.length} projects</p>
        </motion.div>

        {/* Projects Grid: Two Column Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              className="group relative p-8 rounded-3xl border border-border bg-background hover:bg-foreground hover:text-background transition-all duration-500 overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              viewport={{ once: true }}
            >
              {/* Number badge */}
              <span className="absolute top-6 right-6 text-6xl font-black opacity-5 group-hover:opacity-10 transition-opacity select-none">
                {project.id}
              </span>

              {/* Header */}
              <div className="mb-6">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-primary group-hover:text-primary mb-3">
                  {project.subtitle} · {project.duration}
                </p>
                <h3 className="text-2xl md:text-3xl font-black tracking-tight leading-tight">
                  {project.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-sm md:text-base opacity-70 group-hover:opacity-90 leading-relaxed mb-8 font-medium">
                {project.description}
              </p>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-3 py-1 text-xs font-bold uppercase tracking-widest rounded-full border border-current/20 opacity-60 group-hover:opacity-100 group-hover:border-primary group-hover:text-primary transition-all"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {project.sourceUrl && (
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex font-bold text-primary hover:underline"
                >
                  View source on GitHub
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
