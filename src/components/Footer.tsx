import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { href: "https://github.com/kaviyabharathigb", icon: Github, label: "GitHub" },
    { href: "https://linkedin.com/in/kaviyabharathi-balaji", icon: Linkedin, label: "LinkedIn" },
    { href: "mailto:kaviyabharathi67@gmail.com", icon: Mail, label: "Email" },
  ];

  return (
    <footer className="w-full bg-foreground text-background pt-32 pb-10 px-6 rounded-t-[3rem] mt-[-2rem] relative z-20">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-16 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-sans text-5xl md:text-7xl lg:text-[7rem] font-black tracking-tighter leading-[0.9] mb-10">
              ready to build<br/>something<br/>great?
            </h2>
            <a 
              href="mailto:kaviyabharathi67@gmail.com"
              className="inline-flex items-center gap-3 px-8 py-5 bg-primary text-primary-foreground rounded-full font-black text-xl md:text-2xl hover:scale-105 transition-transform"
            >
              Start a project <ArrowUpRight className="w-7 h-7" />
            </a>
          </motion.div>

          <motion.div 
            className="flex flex-col gap-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="font-bold text-background/50 uppercase tracking-widest text-sm mb-2">Connect</h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-16 h-16 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110"
                  title={social.label}
                >
                  <social.icon className="w-7 h-7" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div 
          className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-background/60 font-semibold"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p>© {currentYear} Kaviya Bharathi. All rights reserved.</p>
          <div className="flex flex-wrap gap-8 text-sm uppercase tracking-widest">
            <a href="#about" className="hover:text-primary transition-colors">who am i</a>
            <a href="#projects" className="hover:text-primary transition-colors">what i've built</a>
            <a href="#contact" className="hover:text-primary transition-colors">say hello</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
