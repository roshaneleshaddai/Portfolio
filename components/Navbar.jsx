"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/research", label: "Research" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  return (
    <motion.header 
      className="sticky top-0 z-50 glass-effect border-b border-white/5"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <nav className="container-max flex items-center justify-between py-4">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link href="/" className="flex items-center gap-3">
            <Image 
              src="/alphaone.png" 
              alt="AlphaOne Logo" 
              width={40} 
              height={40}
              className="rounded-sm"
            />
            <span className="font-bold text-xl tracking-wide gradient-text">
              AlphaOne
            </span>
          </Link>
        </motion.div>
        
        <div className="flex items-center gap-2 sm:gap-4">
          <ul className="hidden sm:flex items-center gap-1 lg:gap-2 text-sm">
            {links.map((link, index) => (
              <motion.li 
                key={link.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Link 
                  href={link.href} 
                                  className={`relative px-4 py-2 rounded-lg transition-all duration-300 ${
                  pathname === link.href 
                    ? "text-accent font-medium" 
                    : "text-secondary hover:text-primary"
                }`}
                >
                  {pathname === link.href && (
                    <motion.div
                      className="absolute inset-0 bg-accent/10 rounded-lg border border-accent/20"
                      layoutId="activeTab"
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              </motion.li>
            ))}
          </ul>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.5 }}
          >
            <ThemeToggle />
          </motion.div>
          
          {/* Mobile Menu Button */}
          <motion.button
            className="sm:hidden p-2 rounded-lg border border-white/10 hover:border-white/20 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </motion.button>
        </div>
      </nav>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="sm:hidden border-t border-white/5 bg-card-bg backdrop-blur"
          >
            <div className="container-max py-4 space-y-2">
              {links.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Link
                    href={link.href}
                    className={`block px-4 py-3 rounded-lg transition-all duration-300 ${
                      pathname === link.href
                        ? "text-accent font-medium bg-accent/10"
                        : "text-secondary hover:text-primary hover:bg-white/5"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
