"use client";
import { motion } from "framer-motion";
import { 
  SiNextdotjs, 
  SiReact, 
  SiTailwindcss, 
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiFlutter,
  SiDocker,
  SiOpenai,
  SiPython,
  SiStreamlit
} from "react-icons/si";
import { Brain, Cloud } from "lucide-react";

const techIcons = {
  "Next.js": { icon: SiNextdotjs, color: "#000000" },
  "React": { icon: SiReact, color: "#61DAFB" },
  "TailwindCSS": { icon: SiTailwindcss, color: "#06B6D4" },
  "Node.js": { icon: SiNodedotjs, color: "#339933" },
  "Express": { icon: SiExpress, color: "#000000" },
  "MongoDB": { icon: SiMongodb, color: "#47A248" },
  "Flutter": { icon: SiFlutter, color: "#02569B" },
  "AWS": { icon: Cloud, color: "#FF9900" },
  "Docker": { icon: SiDocker, color: "#2496ED" },
  "Python": { icon: SiPython, color: "#3776AB" },
  "LLMs": { icon: Brain, color: "#16a34a" },
  "Streamlit": { icon: SiStreamlit, color: "#FF4B4B" }
};

export default function ProjectCard({ title, description, tech=[], links=[] }) {
  return (
    <motion.article 
      className="card p-6 flex flex-col h-full"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      whileHover={{ 
        scale: 1.02,
        transition: { duration: 0.2 }
      }}
    >
      <motion.h3 
        className="text-xl font-semibold mb-3 gradient-text"
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        {title}
      </motion.h3>
      
      <motion.p 
        className="text-secondary leading-relaxed flex-grow"
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        {description}
      </motion.p>
      
      {tech.length > 0 && (
        <motion.div 
          className="mt-4 flex flex-wrap gap-2"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          {tech.map((techName, i) => {
            const techData = techIcons[techName];
            const IconComponent = techData?.icon;
            return (
              <motion.span
                key={i}
                className="tech-tag flex items-center gap-1"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.3, 
                  delay: 0.4 + (i * 0.05) 
                }}
                whileHover={{ scale: 1.05 }}
              >
                {IconComponent && (
                  <IconComponent 
                    size={12} 
                    style={{ color: techData.color }}
                  />
                )}
                <span className="text-xs">{techName}</span>
              </motion.span>
            );
          })}
        </motion.div>
      )}
      
      {links.length > 0 && (
        <motion.div 
          className="mt-6 flex flex-wrap gap-3"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.5 }}
        >
          {links.map((l, i) => (
            <motion.a
              key={i}
              href={l.href}
              target="_blank"
              className="btn text-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.3, 
                delay: 0.6 + (i * 0.1) 
              }}
            >
              {l.label}
              <motion.span
                animate={{ x: [0, 3, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              >
                →
              </motion.span>
            </motion.a>
          ))}
        </motion.div>
      )}
    </motion.article>
  );
}
