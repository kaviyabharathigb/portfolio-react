import { GraduationCap, Award } from "lucide-react";
import { motion } from "framer-motion";

const Education = () => {
  return (
    <section id="education" className="py-24 px-6 bg-secondary/10">
      <div className="max-w-[1400px] mx-auto">
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="font-sans text-4xl md:text-6xl font-black mb-4 tracking-tighter uppercase">
            what i've learned
          </h2>
          <p className="text-muted-foreground text-xl max-w-2xl">
            Academic background and continuous learning
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Education Card */}
          <motion.div 
            className="p-10 rounded-[2.5rem] bg-foreground text-background shadow-2xl flex flex-col justify-between"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div>
              <div className="inline-flex items-center gap-3 mb-10 px-4 py-2 rounded-full border border-current/20">
                <GraduationCap className="w-5 h-5 text-primary" />
                <span className="font-bold text-sm uppercase tracking-widest text-primary">Degree</span>
              </div>
              
              <h3 className="text-4xl md:text-5xl font-black tracking-tight mb-4">M.Sc. in Physics</h3>
              <p className="text-lg opacity-80 font-medium mb-2">STET Women's College, Tamil Nadu</p>
              <p className="opacity-70 font-medium mb-10">2019 – 2021</p>
            </div>
            
            <div className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-full font-black text-xl w-fit">
              CGPA: 9.0 / 10
            </div>
          </motion.div>

          {/* Certifications Card */}
          <motion.div 
            className="p-10 rounded-[2.5rem] bg-background border border-border shadow-2xl flex flex-col"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-3 mb-10 px-4 py-2 rounded-full border border-border w-fit">
              <Award className="w-5 h-5 text-primary" />
              <span className="font-bold text-sm uppercase tracking-widest text-foreground">Certifications</span>
            </div>
            
            <div className="space-y-6 flex-1 flex flex-col justify-center">
              <div className="p-6 rounded-[2rem] bg-secondary/30 hover:bg-primary transition-colors duration-300 group">
                <h4 className="font-black text-2xl md:text-3xl tracking-tight mb-2 group-hover:text-primary-foreground">The Complete Python Bootcamp</h4>
                <p className="font-semibold text-muted-foreground group-hover:text-primary-foreground/80">Udemy</p>
              </div>
              
              <div className="p-6 rounded-[2rem] bg-secondary/30 hover:bg-foreground hover:text-background transition-colors duration-300 group">
                <h4 className="font-black text-2xl md:text-3xl tracking-tight mb-2">Master Electron: Desktop Apps</h4>
                <p className="font-semibold text-muted-foreground group-hover:text-background/80">Udemy</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;
