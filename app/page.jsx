"use client";
import { motion } from "framer-motion";
import Link from "next/link";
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
  SiPython
} from "react-icons/si";
import { Brain, Code, Database, Cloud, Server } from "lucide-react";
import Image from "next/image";
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

const techSkills = [
  { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "TailwindCSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Express", icon: SiExpress, color: "#000000" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "Flutter", icon: SiFlutter, color: "#02569B" },
  { name: "AWS", icon: Cloud, color: "#FF9900" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "OpenAI API", icon: SiOpenai, color: "#412991" },
  { name: "LangChain", icon: Brain, color: "#16a34a" }
];

export default function Home() {
  return (
    <motion.div 
      className="space-y-12"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Hero Section */}
      <motion.section 
        className="card p-8 md:p-12 relative overflow-hidden"
        variants={itemVariants}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent"></div>
        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-6 lg:gap-8">
          <div className="flex-1 text-center lg:text-left">
            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="gradient-text">Matta Eleshaddai Roshan</span>
            </motion.h1>
          
            <motion.p 
              className="text-lg text-secondary mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Full‑Stack Developer • AI/ML Enthusiast • Freelancer — 
              <span className="text-accent font-semibold ml-2 animate-pulse-slow">Open to Work</span>
            </motion.p>
            
            <motion.div 
              className="flex flex-wrap gap-3 sm:gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Link href="/projects" className="btn">
                <span>View Projects</span>
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </Link>
              <Link href="/research" className="btn">Research</Link>
              <Link href="/contact" className="btn">Contact Me</Link>
            </motion.div>
          </div>
          
          {/* Profile Image Placeholder */}
          <motion.div
            className="flex-shrink-0 order-first lg:order-last"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-full bg-gradient-to-br from-accent/20 to-accent/5 border-2 border-accent/30 flex items-center justify-center overflow-hidden">
              {/* <div className="w-full h-full bg-gradient-to-br from-accent/10 to-transparent rounded-full flex items-center justify-center">
                <motion.div
                  className="text-6xl md:text-8xl text-accent/60"
                  animate={{ 
                    scale: [1, 1.05, 1],
                    opacity: [0.6, 0.8, 0.6]
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  👨‍💻
                </motion.div>
              </div> */}
                             <Image 
                 src="/roshan.jpg" 
                 alt="Profile" 
                 width={260} 
                 height={260} 
                 className="rounded-full object-cover w-full h-full"
               />
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* About & Skills Section */}
      <motion.section 
        className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8"
        variants={itemVariants}
      >
        <motion.div 
          className="card p-8"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <motion.h2 
            className="text-2xl font-semibold mb-4 gradient-text"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            About Me
          </motion.h2>
          <motion.p 
            className="text-secondary leading-relaxed"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            Final‑year B.Tech (IT) with 2+ years hands‑on experience building scalable apps
            using MERN, Next.js, Flutter, and AWS. Led cross‑functional teams, shipped e‑commerce,
            CRM, and AI features. I help teams go from idea → production with clean, modern UX.
          </motion.p>
          <motion.div 
            className="mt-6 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
          >
            <a href="https://github.com/roshaneleshaddai" target="_blank" className="link">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/roshan-eleshaddai" target="_blank" className="link">
              LinkedIn
            </a>
            <a href="mailto:roshaneleshaddai123@gmail.com" className="link">
              Email
            </a>
          </motion.div>
        </motion.div>

        <motion.div 
          className="card p-8"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <motion.h2 
            className="text-2xl font-semibold mb-6 gradient-text"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Tech Skills
          </motion.h2>
          <motion.div 
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2 sm:gap-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            {techSkills.map((skill, index) => {
              const IconComponent = skill.icon || Code; // Fallback to Code icon
              return (
                <motion.div
                  key={skill.name}
                  className="tech-tag flex items-center gap-2 justify-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    duration: 0.4, 
                    delay: 1.0 + (index * 0.05),
                    ease: "easeOut"
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  {IconComponent && (
                    <IconComponent 
                      size={16} 
                      style={{ color: skill.color }}
                    />
                  )}
                  <span className="text-xs">{skill.name}</span>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </motion.section>
    </motion.div>
  );
}
