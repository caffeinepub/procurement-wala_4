import { ArrowRight, ChevronDown } from "lucide-react";
import { motion } from "motion/react";

export function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #050F1E 0%, #071B31 40%, #0B2A4A 70%, #0D3260 100%)",
      }}
    >
      {/* Background Image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-procurement-bg.dim_1920x1080.jpg')",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(5,15,30,0.93) 0%, rgba(7,27,49,0.88) 50%, rgba(11,42,74,0.78) 100%)",
        }}
      />

      {/* Decorative elements */}
      <div className="absolute top-20 right-0 w-96 h-96 rounded-full opacity-5 bg-gold blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-20 w-64 h-64 rounded-full opacity-5 bg-gold blur-3xl pointer-events-none" />
      <div
        className="absolute left-0 top-0 bottom-0 w-1 opacity-30"
        style={{
          background:
            "linear-gradient(to bottom, transparent, #C9A24A, transparent)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gold/40 bg-gold/10 mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            <span className="text-gold text-xs font-semibold tracking-widest uppercase">
              World-Class Procurement Advisory
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6"
          >
            Transforming <span className="text-gold">Procurement,</span>
            <br />
            Empowering <span className="text-gold">Growth.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-white/75 leading-relaxed mb-10 max-w-2xl"
          >
            Expert consulting, mentoring, and outsourcing for IT &amp; Non-IT
            procurement. Empowering freshers, professionals, startups, MSMEs,
            and enterprises to achieve procurement excellence with 15+ years of
            industry expertise.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4 items-center"
          >
            <button
              type="button"
              onClick={() => scrollTo("expertise")}
              data-ocid="hero.primary_button"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-gold hover:bg-gold-light text-navy-dark font-bold text-sm rounded transition-all duration-200 shadow-gold"
            >
              Explore Solutions
              <ArrowRight
                size={16}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </button>
            <button
              type="button"
              onClick={() => scrollTo("about")}
              data-ocid="hero.secondary_button"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/40 hover:border-gold/60 text-white hover:text-gold font-semibold text-sm rounded transition-all duration-200"
            >
              Our Approach
            </button>
          </motion.div>
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 pt-8 border-t border-white/10 flex flex-wrap gap-6 items-center"
        >
          {[
            "BCG Methodology",
            "McKinsey Frameworks",
            "ISO Certified Process",
            "CIPS Aligned",
          ].map((badge) => (
            <div key={badge} className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              <span className="text-white/50 text-xs font-medium tracking-wide">
                {badge}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40">
        <span className="text-white text-[10px] tracking-widest uppercase">
          Scroll
        </span>
        <ChevronDown size={16} className="text-white animate-bounce" />
      </div>
    </section>
  );
}
