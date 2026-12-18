import { motion } from "framer-motion";

const projects = [
  {
    id: "01",
    title: "Twellr – Admin Portal",
    subtitle: "Centralized Management System",
    duration: "Ongoing",
    tech: ["Django", "NestJS", "Next.js", "PostgreSQL"],
    description: "Spearheading the core Admin Portals for centralized product, service, and vendor management. Architected dedicated microservices and a robust API Gateway.",
  },
  {
    id: "02",
    title: "Twellr – AI Marketplace",
    subtitle: "Beauty & Wellness Platform (UAE)",
    duration: "2 months",
    tech: ["Next.js", "Flask", "PostgreSQL", "Strapi CMS"],
    description: "Scalable beauty marketplace supporting B2C ecommerce, dynamic service bookings, and AI-driven user consultations. Designed Skin and Hair Analysis APIs.",
  },
  {
    id: "03",
    title: "Twellr B2B Platform",
    subtitle: "Enterprise B2B Ecommerce",
    duration: "2 months",
    tech: ["Django", "NestJS", "Next.js", "AWS Cognito"],
    description: "Comprehensive B2B enterprise platform for bulk product orders and corporate service management. Streamlined vendor onboarding workflows by 40%.",
  },
  {
    id: "04",
    title: "Edsward",
    subtitle: "AI Document Redaction Platform",
    duration: "2 months",
    tech: ["Spring Boot", "Nuxt 3", "Vue 3", "PostgreSQL"],
    description: "Enterprise-grade document redaction platform utilizing AI to identify and mask Personally Identifiable Information (PII) with 95%+ accuracy.",
  },
  {
    id: "05",
    title: "BioArt",
    subtitle: "E-commerce Website",
    duration: "5 months",
    tech: ["Django", "Node.js", "PostgreSQL", "Strapi CMS"],
    description: "Scalable backend services for a SaaS-based ecommerce platform. Integrated Strapi CMS and automated marketing pipelines via Mailchimp and PDF generation.",
  },
  {
    id: "06",
    title: "ATS",
    subtitle: "HR Recruitment Automation",
    duration: "4 months",
    tech: ["React.js", "Oracle APEX", "PL/SQL", "Gemini AI"],
    description: "Enterprise recruitment platform integrated with Gemini AI for automated resume parsing and intelligent candidate-job matching algorithms.",
  },
  {
    id: "07",
    title: "Branston Supplier Portal",
    subtitle: "Supply Chain Platform",
    duration: "1.5 years",
    tech: ["Angular 14", "Node.js", "Express.js", "MySQL"],
    description: "Centralized B2B supplier portal improving supply chain visibility. Optimized complex MySQL database schemas for high-volume transactions.",
  },
  {
    id: "08",
    title: "SurfaceAI",
    subtitle: "AI Product Platform",
    duration: "8 months",
    tech: ["Electron.js", "Python", "SQLite"],
    description: "Led critical version upgrades for a desktop-based AI platform. Resolved memory leaks and optimized Python backend services.",
  },
  {
    id: "09",
    title: "iAgami Website",
    subtitle: "Corporate Website",
    duration: "2 months",
    tech: ["WordPress", "PHP", "HTML", "CSS"],
    description: "Engineered 85% of the corporate website architecture, seamlessly integrating custom PHP functionality. Optimized frontend performance and Core Web Vitals.",
  },
  {
    id: "10",
    title: "HarvestEye",
    subtitle: "AgriTech Dashboard",
    duration: "1.2 years",
    tech: ["Angular", "Python (Django)", "MySQL"],
    description: "Built data-intensive Angular UI dashboards to visualize real-time IoT crop analytics. Engineered reliable Django backend services for high-throughput data streams.",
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
