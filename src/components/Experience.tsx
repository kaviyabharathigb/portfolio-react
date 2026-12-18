import { Briefcase, Calendar, ArrowRight, Zap } from "lucide-react";
import { motion } from "framer-motion";

const experiences = [
  {
    title: "Full Stack Developer",
    company: "iAgami Technologies Pvt Ltd",
    period: "Apr 2024 – Dec 2026",
    duration: "2 years 8 months",
    tech: ["Python", "Django", "Node.js", "NestJS", "Next.js", "Gemini AI", "AWS Cognito", "FastMCP", "WordPress"],
    highlights: [
      "Built full-stack solutions for ecommerce, recruitment, wellness, and enterprise applications using REST APIs and microservices.",
      "Integrated Gemini AI for resume parsing, candidate skill extraction, and candidate-job matching.",
      "Configured AWS Cognito authentication and social login for secure user access.",
      "Automated invoice generation and email marketing; enhanced vendor onboarding and wholesale catalog administration.",
      "Contributed to the corporate website using WordPress, PHP, HTML, and CSS.",
      "Prototyped a Python/FastMCP server-client connecting AI applications with internal APIs."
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
      "Mentored 3+ developers, conducted Bitbucket code reviews, and collaborated with QA on production releases."
    ],
    color: "bg-foreground text-background",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="relative w-full py-24 px-6 bg-secondary/30">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="font-sans text-4xl md:text-6xl font-black mb-6 tracking-tighter uppercase">
            where i've been
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Professional career spanning SaaS, AI, and ecommerce platforms
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`rounded-[2.5rem] p-10 flex flex-col justify-between ${exp.color} hover:scale-[1.02] transition-transform duration-500`}
            >
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-current/20 mb-8">
                  <Briefcase className="w-4 h-4" />
                  <span className="text-sm font-semibold">{exp.company}</span>
                </div>
                
                <h3 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter leading-tight">{exp.title}</h3>
                
                <div className="flex items-center gap-2 opacity-80 mb-8 font-medium">
                  <Calendar className="w-4 h-4" />
                  <span>{exp.period}</span>
                  <span className="mx-2">•</span>
                  <span>{exp.duration}</span>
                </div>

                <div className="space-y-3 mb-10">
                  {exp.highlights.map((highlight, i) => (
                    <div key={i} className="flex gap-3 text-sm md:text-base opacity-90 leading-relaxed">
                      <span className="font-bold mt-1">→</span>
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-8 border-t border-current/20">
                {exp.tech.map((t) => (
                  <span key={t} className="text-sm px-4 py-2 rounded-full border border-current/30 font-semibold">
                    {t}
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

export default Experience;
