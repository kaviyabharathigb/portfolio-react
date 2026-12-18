import { Mail, Phone, MapPin, Github, Linkedin, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState } from "react";

const Contact = () => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    if (!formData.name.trim()) { setError("Name is required"); return; }
    if (!validateEmail(formData.email)) { setError("Please enter a valid email address"); return; }
    if (!formData.message.trim()) { setError("Message is required"); return; }
    if (formData.message.trim().length < 10) { setError("Message must be at least 10 characters long"); return; }

    setLoading(true);
    try {
      const response = await fetch("https://formspree.io/f/mvzqwbnj", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => {
          setSubmitted(false);
          setShowForm(false);
          setError("");
        }, 2500);
      } else {
        const data = await response.json();
        setError(data.error || "Failed to send message. Please try again.");
      }
    } catch (error) {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative min-h-screen w-full flex items-center justify-center py-24 px-6 bg-background">
      <div className="max-w-[1400px] mx-auto w-full">
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="font-sans text-4xl md:text-6xl font-black mb-4 tracking-tighter uppercase">
            say hello
          </h2>
          <p className="text-muted-foreground text-xl max-w-2xl">
            Let's build something exceptional together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Huge CTA Card */}
          <motion.div 
            className="p-10 md:p-16 rounded-[2.5rem] bg-primary text-primary-foreground flex flex-col justify-between"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div>
              <h3 className="text-4xl md:text-6xl font-black tracking-tighter leading-[0.9] mb-8">
                have an<br/>idea?
              </h3>
              <p className="text-xl md:text-2xl font-medium opacity-90 max-w-md">
                I'm always open to discussing product design work or partnership opportunities.
              </p>
            </div>
            
            <button 
              onClick={() => setShowForm(true)}
              className="mt-12 w-fit px-8 py-4 bg-foreground text-background rounded-full font-black text-xl hover:scale-105 transition-transform flex items-center gap-3 shadow-xl"
            >
              Start a project <ArrowUpRightIcon className="w-6 h-6" />
            </button>
          </motion.div>

          {/* Socials & Info Bento */}
          <div className="grid gap-8">
            <motion.div 
              className="p-10 rounded-[2.5rem] bg-secondary/50 border border-border"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-sm uppercase tracking-widest font-bold mb-8 text-muted-foreground">Reach out</h4>
              <div className="space-y-6">
                <a href="mailto:kaviyabharathi67@gmail.com" className="flex items-center gap-4 group">
                  <div className="w-16 h-16 rounded-full bg-background border border-border flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Mail className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-semibold">Email</p>
                    <p className="text-xl font-bold">kaviyabharathi67@gmail.com</p>
                  </div>
                </a>
                <a href="tel:+918610989178" className="flex items-center gap-4 group">
                  <div className="w-16 h-16 rounded-full bg-background border border-border flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Phone className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-semibold">Phone</p>
                    <p className="text-xl font-bold">+91 8610989178</p>
                  </div>
                </a>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-background border border-border flex items-center justify-center">
                    <MapPin className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-semibold">Location</p>
                    <p className="text-xl font-bold">Tamil Nadu, India</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="p-10 rounded-[2.5rem] bg-foreground text-background flex items-center justify-between"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h4 className="text-3xl font-black tracking-tight">Socials.</h4>
              <div className="flex gap-4">
                <a href="https://github.com/kaviyabharathigb" target="_blank" rel="noopener noreferrer" className="w-16 h-16 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                  <Github className="w-7 h-7" />
                </a>
                <a href="https://linkedin.com/in/kaviyabharathi-balaji" target="_blank" rel="noopener noreferrer" className="w-16 h-16 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                  <Linkedin className="w-7 h-7" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Modal Backdrop & Form logic remains unchanged */}
      {showForm && (
        <motion.div
          className="fixed inset-0 bg-black/80 z-40 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowForm(false)}
        />
      )}

      {showForm && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className="bg-background rounded-[2.5rem] shadow-2xl max-w-lg w-full border border-border p-10 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-6 right-6 p-3 bg-secondary rounded-full hover:bg-foreground hover:text-background transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-4xl font-black mb-2 tracking-tight">Let's talk.</h3>
            <p className="text-muted-foreground text-lg mb-8 font-medium">
              I'll get back to you as soon as possible.
            </p>

            {submitted ? (
              <motion.div className="text-center py-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="w-24 h-24 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-6 text-4xl font-black">✓</div>
                <h4 className="text-3xl font-black mb-2">Message sent!</h4>
                <p className="text-muted-foreground text-lg">Thank you for reaching out.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <motion.div className="p-4 rounded-xl bg-destructive/10 text-destructive font-bold">
                    {error}
                  </motion.div>
                )}
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your Name"
                    className="w-full px-6 py-4 rounded-2xl bg-secondary/50 border-none focus:ring-4 focus:ring-primary/20 font-medium text-lg placeholder:text-muted-foreground/60 transition-all"
                    required
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Email Address"
                    className="w-full px-6 py-4 rounded-2xl bg-secondary/50 border-none focus:ring-4 focus:ring-primary/20 font-medium text-lg placeholder:text-muted-foreground/60 transition-all"
                    required
                  />
                </div>
                <div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="How can I help you?"
                    rows={4}
                    className="w-full px-6 py-4 rounded-2xl bg-secondary/50 border-none focus:ring-4 focus:ring-primary/20 font-medium text-lg placeholder:text-muted-foreground/60 transition-all resize-none"
                    required
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full py-4 bg-primary text-primary-foreground rounded-full font-black text-xl hover:scale-[1.02] transition-transform disabled:opacity-70 disabled:hover:scale-100 flex items-center justify-center gap-2"
                >
                  {loading ? "Sending..." : "Send Message"}
                  <Send className="w-5 h-5" />
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

// Helper component since we use the icon directly
const ArrowUpRightIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M7 17l9.2-9.2M17 17V7H7"/>
  </svg>
);

export default Contact;
