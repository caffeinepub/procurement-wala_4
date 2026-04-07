import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Consulting", href: "#expertise" },
  { label: "Training", href: "#serve" },
  { label: "Outsourcing", href: "#outsourcing" },
  { label: "Insights", href: "#testimonials" },
  { label: "Contact", href: "#consultation" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy-dark shadow-lg shadow-navy-dark/40"
          : "bg-navy-dark/95"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleNavClick("#home")}
            className="flex items-center gap-3 group"
            data-ocid="nav.link"
            aria-label="Procurement Wala Home"
          >
            <div className="w-10 h-10 rounded-sm bg-gold flex items-center justify-center flex-shrink-0 group-hover:bg-gold-light transition-colors">
              <span className="text-navy font-bold text-base leading-none">
                PW
              </span>
            </div>
            <div className="text-left">
              <div className="text-white font-bold text-sm lg:text-base leading-tight tracking-wide">
                PROCUREMENT WALA
              </div>
              <div className="text-gold text-[10px] lg:text-xs leading-tight font-medium tracking-wider">
                By Ravinder Kapoor
              </div>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                data-ocid="nav.link"
                className="px-3 py-2 text-sm text-white/80 hover:text-gold font-medium transition-colors rounded"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleNavClick("#consultation")}
              data-ocid="nav.primary_button"
              className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 bg-gold hover:bg-gold-light text-navy-dark font-semibold text-sm rounded transition-colors shadow-gold"
            >
              Get a Consultation
            </button>
            <button
              type="button"
              className="lg:hidden p-2 text-white hover:text-gold transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              data-ocid="nav.toggle"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-navy-dark border-t border-white/10 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  data-ocid="nav.link"
                  className="text-left px-3 py-2.5 text-sm text-white/80 hover:text-gold font-medium transition-colors rounded"
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNavClick("#consultation")}
                data-ocid="nav.primary_button"
                className="mt-2 px-4 py-2.5 bg-gold hover:bg-gold-light text-navy-dark font-semibold text-sm rounded transition-colors text-center"
              >
                Get a Consultation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
