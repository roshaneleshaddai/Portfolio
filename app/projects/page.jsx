"use client";
import { motion } from "framer-motion";
import ProjectCard from "../../components/ProjectCard";

const projectsData = [
  {
    title: "Video Summarization & Quiz Generator (LLMs)",
    description: "Processes YouTube/uploads, generates summaries and auto‑quizzes using NLP.",
    tech: ["Python", "LLMs", "Streamlit", "MongoDB"],
    links: [
      { label: "GitHub", href: "https://github.com/roshaneleshaddai" }
    ]
  },
  {
    title: "Conference Management System",
    description: "Responsive websites for 500+ attendees with <2s loads, better navigation.",
    tech: ["Next.js", "MongoDB", "Node.js"],
    links: [
      { label: "GitHub", href: "https://github.com/roshaneleshaddai" }
    ]
  },
  {
    title: "BagAgain E‑commerce (Lead Dev)",
    description: "Microservices architecture, real‑time inventory, 99.8% uptime.",
    tech: ["Next.js", "Flutter", "Express", "AWS", "MongoDB"],
    links: [
      { label: "GitHub", href: "https://github.com/roshaneleshaddai" }
    ]
  }
];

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

export default function ProjectsPage() {
  return (
    <motion.section 
      className="space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
          }
        }}
      >
        <h1 className="text-4xl font-bold mb-4 gradient-text">Projects</h1>
        <p className="text-lg text-secondary">
          Selected work showcasing my expertise in full-stack development, AI/ML, and modern web technologies. 
          Each project includes a GitHub or live link.
        </p>
      </motion.div>
      
      <motion.div 
        className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.2,
              delayChildren: 0.3
            }
          }
        }}
      >
        {projectsData.map((project, i) => (
          <motion.div
            key={i}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, ease: "easeOut" }
              }
            }}
          >
            <ProjectCard {...project} />
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}
