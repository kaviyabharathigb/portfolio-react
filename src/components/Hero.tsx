import { ArrowRight, Download, Code2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="min-h-screen relative flex items-center justify-center px-6 overflow-hidden bg-background">
      {/* Creative Background Elements */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob" />
      <div className="absolute top-1/3 right-10 w-72 h-72 bg-foreground/10 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000" />

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center relative z-10 pt-20">

        {/* Left Side: Creative Typography */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-secondary/30 text-sm font-bold uppercase mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span>Full Stack Developer · Python · Applied AI</span>
          </div>

          <h1 className="font-sans text-5xl md:text-7xl lg:text-8xl leading-[1.1] font-black tracking-tighter text-foreground mb-6">
            Kaviya<br />Bharathi
          </h1>

          <p className="text-muted-foreground text-lg md:text-xl max-w-lg mb-10 leading-relaxed">
            Full Stack Developer with 5 years of experience, including 4 years with Python and Django. I build SaaS, enterprise, e-commerce, and AI-powered applications, including KAIRA, my independent AI Operations Copilot.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="px-6 py-3 bg-foreground text-background rounded-full font-bold hover:scale-105 transition-transform flex items-center gap-2 shadow-lg"
            >
              View Work <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/resume/Kaviya_Bharathi_Balaji_B.pdf"
              download
              className="px-6 py-3 bg-secondary/30 text-foreground border border-border rounded-full font-bold hover:bg-secondary transition-colors flex items-center gap-2"
            >
              Resume <Download className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        {/* Right Side: Creative Abstract Composition */}
        <div className="relative hidden lg:flex items-center justify-center h-[500px]">
          <motion.div
            className="absolute w-80 h-80 border border-primary/30 rounded-[3rem] rotate-12"
            animate={{ rotate: 372 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute w-72 h-72 border border-foreground/20 rounded-[3rem] -rotate-12"
            animate={{ rotate: -372 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          />

          <motion.div
            className="relative z-10 glass-effect p-8 rounded-[2rem] w-64 shadow-2xl flex flex-col items-center justify-center text-center backdrop-blur-xl bg-background/60"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ y: -10 }}
          >
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-6">
              <Code2 className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="text-2xl font-black mb-2 tracking-tight text-foreground">Expertise</h3>
            <p className="text-sm font-medium text-muted-foreground">Full Stack Engineering & AI Integration</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
