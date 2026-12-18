import { motion } from "framer-motion";

const row1 = [
  "Python", "JavaScript", "TypeScript", "SQL", "React.js", "Next.js",
  "Angular", "Vue.js", "Nuxt 3", "Vite", "HTML5", "CSS3"
];

const row2 = [
  "Django", "FastAPI", "Node.js", "NestJS", "Express.js", "Flask",
  "REST APIs", "Microservices", "PostgreSQL", "MySQL", "MongoDB", "SQLite"
];

const row3 = [
  "Chroma", "pgvector", "RAG", "Embeddings", "Semantic Search", "Gemini API",
  "AI Agents", "MCP", "FastMCP", "AWS Cognito", "Docker", "Docker Compose",
  "Git", "Bitbucket", "GitHub Copilot", "Claude", "Codex", "Cursor", "Antigravity"
];

// Helper component for an infinitely scrolling row
const MarqueeRow = ({ items, reverse = false, speed = 40 }: { items: string[], reverse?: boolean, speed?: number }) => {
  return (
    <div className="flex w-full overflow-hidden whitespace-nowrap py-4">
      <motion.div
        className="flex gap-4 md:gap-8 whitespace-nowrap pr-4 md:pr-8"
        animate={{
          x: reverse ? [ "-50%", "0%" ] : [ "0%", "-50%" ]
        }}
        transition={{
          repeat: Infinity,
          repeatType: "loop",
          duration: speed,
          ease: "linear",
        }}
      >
        {/* Render twice for seamless looping */}
        {[...items, ...items, ...items, ...items].map((item, index) => (
          <div
            key={`${item}-${index}`}
            className="flex items-center justify-center px-8 py-6 bg-secondary/30 rounded-full border border-border/50 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors cursor-default"
          >
            <span className="text-2xl md:text-4xl font-black tracking-tight">{item}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="relative min-h-screen w-full flex flex-col justify-center py-24 bg-background overflow-hidden">
      <div className="max-w-[1400px] mx-auto w-full px-6">
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="font-sans text-4xl md:text-6xl font-black mb-4 tracking-tighter uppercase">
            what i use
          </h2>
          <p className="text-muted-foreground text-xl max-w-2xl">
            A comprehensive toolkit of modern frameworks and enterprise technologies.
          </p>
        </motion.div>
      </div>

      <div className="w-full flex flex-col gap-2 mt-8 -rotate-2 scale-105">
        <MarqueeRow items={row1} speed={45} />
        <MarqueeRow items={row2} speed={55} reverse={true} />
        <MarqueeRow items={row3} speed={50} />
      </div>
    </section>
  );
};

export default Skills;
