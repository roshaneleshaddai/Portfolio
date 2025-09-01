"use client";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";

export default function Footer() {
  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/roshaneleshaddai",
      icon: Github,
      color: "#333"
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/eleshaddai-roshan-2a3737266/",
      icon: Linkedin,
      color: "#0077B5"
    },
    {
      name: "Email",
      href: "mailto:roshaneleshaddai123@gmail.com",
      icon: Mail,
      color: "#EA4335"
    },
    {
      name: "Twitter",
      href: "https://twitter.com/roshaneleshaddai",
      icon: Twitter,
      color: "#1DA1F2"
    }
  ];

  return (
    <motion.footer 
      className="container-max py-10 text-sm"
      style={{ color: "var(--text-muted)" }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div 
        className="flex flex-wrap items-center justify-between gap-4 pt-6"
        style={{ borderTop: "1px solid var(--border-color)" }}
      >
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          © {new Date().getFullYear()} AlphaOne — Freelancer • Open to Work
        </motion.p>
        
        <motion.div 
          className="flex space-x-3"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {socialLinks.map((social, index) => {
            const IconComponent = social.icon;
            return (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.3, 
                  delay: 0.3 + (index * 0.1) 
                }}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                title={social.name}
              >
                <IconComponent size={18} style={{ color: social.color }} />
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </motion.footer>
  );
}
