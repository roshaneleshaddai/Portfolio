"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState(null);

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus(data?.error || "Something went wrong");
      }
    } catch (e) {
      setStatus("Network error");
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <motion.section 
      className="max-w-2xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div 
        className="card p-8 relative overflow-hidden"
        variants={itemVariants}
        whileHover={{ scale: 1.01 }}
        transition={{ duration: 0.3 }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent"></div>
        <div className="relative z-10">
          <motion.h1 
            className="text-4xl font-bold mb-2 gradient-text"
            variants={itemVariants}
          >
            Contact Me
          </motion.h1>
          <motion.p 
            className="text-lg text-secondary mb-8"
            variants={itemVariants}
          >
            Freelancer • Open to Work • Let's build something amazing together
          </motion.p>
          
          <motion.form 
            onSubmit={onSubmit} 
            className="space-y-6"
            variants={itemVariants}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <motion.div
                variants={itemVariants}
                whileFocus={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <label className="block text-sm font-medium text-secondary mb-2">Name</label>
                <input 
                  value={form.name} 
                  onChange={e=>setForm({...form, name:e.target.value})}
                  required 
                  className="w-full rounded-xl px-4 py-3 outline-none transition-all duration-300"
                  style={{
                    backgroundColor: "var(--input-bg)",
                    border: "1px solid var(--border-color)",
                    color: "var(--text-primary)"
                  }}
                />
              </motion.div>
              <motion.div
                variants={itemVariants}
                whileFocus={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <label className="block text-sm font-medium text-secondary mb-2">Email</label>
                <input 
                  type="email" 
                  value={form.email} 
                  onChange={e=>setForm({...form, email:e.target.value})}
                  required 
                  className="w-full rounded-xl px-4 py-3 outline-none transition-all duration-300"
                  style={{
                    backgroundColor: "var(--input-bg)",
                    border: "1px solid var(--border-color)",
                    color: "var(--text-primary)"
                  }}
                />
              </motion.div>
          </div>
            
            <motion.div
              variants={itemVariants}
              whileFocus={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <label className="block text-sm font-medium text-secondary mb-2">Phone</label>
              <input 
                value={form.phone} 
                onChange={e=>setForm({...form, phone:e.target.value})}
                required 
                className="w-full rounded-xl px-4 py-3 outline-none transition-all duration-300"
                style={{
                  backgroundColor: "var(--input-bg)",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-primary)"
                }}
              />
            </motion.div>
            
            <motion.div
              variants={itemVariants}
              whileFocus={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <label className="block text-sm font-medium text-secondary mb-2">Message</label>
              <textarea 
                value={form.message} 
                onChange={e=>setForm({...form, message:e.target.value})}
                rows={5} 
                className="w-full rounded-xl px-4 py-3 outline-none transition-all duration-300 resize-none" 
                placeholder="Tell me about your project..."
                style={{
                  backgroundColor: "var(--input-bg)",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-primary)"
                }}
              />
            </motion.div>
            
            <motion.button 
              className="btn border-accent w-full justify-center" 
              disabled={status==='loading'}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              variants={itemVariants}
            >
              {status==='loading' ? (
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  ⏳
                </motion.span>
              ) : (
                <span>Send Message</span>
              )}
              {status!=='loading' && (
                <motion.span
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              )}
            </motion.button>
            
            {status && status!=="loading" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`p-4 rounded-xl text-sm ${
                  status==="success" 
                    ? "bg-accent/10 border border-accent/20 text-accent" 
                    : "bg-red-500/10 border border-red-500/20 text-red-400"
                }`}
              >
                {status==="success" ? "🎉 Thanks! I'll get back to you soon." : `❌ ${String(status)}`}
              </motion.div>
            )}
          </motion.form>
          
          <motion.div 
            className="mt-8 pt-6 border-t border-white/10 text-center"
            variants={itemVariants}
          >
            <p className="text-sm text-muted mb-4">
              Or reach me directly at
            </p>
            <a 
              className="link text-lg font-medium" 
              href="mailto:roshaneleshaddai123@gmail.com"
            >
              roshaneleshaddai123@gmail.com
            </a>
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
}
