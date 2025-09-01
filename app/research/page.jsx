"use client";
import { motion } from "framer-motion";
import ResearchCard from "../../components/ResearchCard";

const research = [
  {
    title: "Automated Medical Support System for Enhanced User Engagement in Healthcare",
    venue: "Best Paper Award, 2024",
    summary: "Developed an innovative system that leverages AI and machine learning to enhance user engagement in healthcare applications. The system provides personalized medical support, automated health monitoring, and intelligent user interaction patterns to improve patient outcomes and healthcare accessibility.",
    link: "mailto:roshaneleshaddai123@gmail.com"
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

export default function ResearchPage() {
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
        <h1 className="text-4xl font-bold mb-4 gradient-text">Research & Publications</h1>
        <p className="text-lg text-secondary">
          My research focuses on AI/ML applications in healthcare and user engagement systems. 
          I'm passionate about creating technology that makes a real difference in people's lives.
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
        {research.map((publication, i) => (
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
            <ResearchCard {...publication} />
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}
