import { Code2, Users, Zap, Globe } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  { icon: Code2, value: "5", label: "Years Experience" },
  { icon: Users, value: "3+", label: "Developers Mentored" },
  { icon: Zap, value: "1", label: "Independent AI Product" },
  { icon: Globe, value: "11", label: "Selected Projects" },
];

const About = () => {
  return (
    <section id="about" className="relative w-full py-32 bg-foreground text-background overflow-hidden">
      {/* Marquee Header */}
      <div className="w-full flex whitespace-nowrap overflow-hidden border-y border-background/20 py-6 mb-24">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: [0, -1000] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 15,
            ease: "linear",
          }}
        >
          <h2 className="font-sans text-5xl md:text-7xl font-black tracking-tighter uppercase mr-4">
            who am i who am i who am i who am i who am i who am i who am i who am i who am i who am i who am i who am i
          </h2>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p className="text-2xl md:text-3xl font-medium leading-relaxed tracking-tight">
              Full Stack Developer with 5 years of experience, including 4 years of hands-on Python and Django development.
              I build SaaS, enterprise, e-commerce, and AI-powered applications.
            </p>
            <p className="text-background/70 text-lg leading-relaxed">
              Technical expertise spans <span className="text-primary font-bold">Python (Django, FastAPI)</span>,
              <span className="text-primary font-bold"> Node.js (NestJS)</span>,
              <span className="text-primary font-bold"> React/Next.js</span>,
              <span className="text-primary font-bold"> Angular</span>, and
              <span className="text-primary font-bold"> PostgreSQL</span>. I work across REST APIs, microservices,
              authentication, and third-party integrations.
            </p>
            <p className="text-background/70 text-lg leading-relaxed">
              I independently built <span className="text-primary font-bold">KAIRA</span>, an AI Operations Copilot
              featuring RAG document search, MCP-powered workflows, and human approval steps.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="p-8 rounded-[2rem] bg-background text-foreground hover:bg-primary transition-colors duration-500 flex flex-col items-center justify-center text-center group min-h-[200px]"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                viewport={{ once: true }}
              >
                <stat.icon className="w-10 h-10 mb-6 text-primary group-hover:text-foreground transition-colors" />
                <div className="text-5xl font-black mb-2 tracking-tighter">{stat.value}</div>
                <div className="text-sm font-medium opacity-80 uppercase tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
