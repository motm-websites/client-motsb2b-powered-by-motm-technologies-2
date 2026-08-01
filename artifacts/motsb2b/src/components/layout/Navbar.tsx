import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useConsultation } from "@/components/ui/ConsultationModal";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = [
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Industries", path: "/industries" },
  { name: "Projects", path: "/projects" },
  { name: "Insights", path: "/insights" },
  { name: "Contact", path: "/contact" },
];

export function Navbar() {
  const [location] = useLocation();
  const { openModal } = useConsultation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-[1280px] mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo Left */}
        <div className="flex flex-col">
          <Link href="/" className="font-display font-bold text-2xl text-gradient tracking-tight">
            MOTSB2B
          </Link>
          <span className="font-sans text-[10px] text-slate-500 uppercase tracking-widest mt-[-2px]">
            Powered by MOTM Technologies
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = location === link.path || (link.path !== "/" && location.startsWith(link.path));
            return (
              <Link 
                key={link.name} 
                href={link.path}
                className={`font-subheading text-sm font-semibold transition-colors ${
                  isActive ? "text-blue-600" : "text-slate-600 hover:text-blue-600"
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div 
                    layoutId="navbar-underline"
                    className="h-0.5 w-full bg-gradient-to-r from-cyan-500 to-blue-600 mt-1 absolute"
                  />
                )}
              </Link>
            );
          })}
          <Button onClick={openModal} className="bg-gradient-primary rounded-full px-6 font-subheading font-bold shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 transition-all hover:-translate-y-0.5">
            Book Consultation
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-slate-600"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-slate-100 shadow-xl"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => {
                const isActive = location === link.path;
                return (
                  <Link 
                    key={link.name} 
                    href={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`font-subheading text-lg font-semibold py-2 border-b border-slate-50 ${
                      isActive ? "text-blue-600" : "text-slate-700"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <Button onClick={() => { setIsMobileMenuOpen(false); openModal(); }} className="w-full bg-gradient-primary mt-4">
                Book Consultation
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
