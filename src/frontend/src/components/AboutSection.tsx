import { Award, BookOpen, CheckCircle2, Users } from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

const credentials = [
  "MBA – Supply Chain & Procurement Management",
  "15+ Years Industry Experience across IT & Manufacturing",
  "Trained 500+ procurement professionals across India",
  "Expert in SAP Ariba, Coupa & Oracle Procurement",
  "Strategic advisor to 50+ corporates & MSMEs",
  "CIPS-aligned procurement methodology",
];

const achievements = [
  { icon: Award, label: "Industry Expert", sub: "15+ Years" },
  { icon: Users, label: "Professionals Mentored", sub: "500+" },
  { icon: BookOpen, label: "Training Programs", sub: "20+" },
];

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="about"
      className="py-20 lg:py-28 bg-brand-gray-light"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-gold font-semibold text-xs tracking-widest uppercase mb-3">
            Leadership
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy-dark">
            Meet Ravinder Kapoor
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Profile */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="flex flex-col sm:flex-row gap-6 mb-8">
              <div className="flex-shrink-0">
                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-lg overflow-hidden ring-4 ring-gold/30 shadow-card">
                  <img
                    src="/assets/generated/ravinder-kapoor-profile.dim_400x400.jpg"
                    alt="Ravinder Kapoor – Procurement Expert"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-navy-dark">
                  Ravinder Kapoor
                </h3>
                <p className="text-gold font-semibold text-sm mt-1 mb-3">
                  Founder & Chief Procurement Advisor
                </p>
                <div className="flex flex-wrap gap-2">
                  {achievements.map((a) => (
                    <div
                      key={a.label}
                      className="flex items-center gap-1.5 bg-white border border-brand-gray-border rounded-md px-3 py-1.5"
                    >
                      <a.icon size={13} className="text-gold" />
                      <span className="text-navy-dark text-xs font-semibold">
                        {a.sub}
                      </span>
                      <span className="text-brand-gray-text text-xs">
                        {a.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p className="text-brand-gray-text text-sm leading-relaxed mb-6">
              Ravinder Kapoor is one of India's leading procurement advisors
              with over 15 years of hands-on experience across IT,
              manufacturing, and services sectors. Having worked with global
              corporations, startups, and MSMEs, he brings a rare blend of
              strategic vision and practical expertise that transforms
              procurement functions into competitive advantages.
            </p>
            <p className="text-brand-gray-text text-sm leading-relaxed mb-8">
              His mentoring philosophy focuses on building long-term procurement
              capabilities — not just filling knowledge gaps. He has helped
              hundreds of freshers launch their careers and guided mid-level
              professionals into leadership roles.
            </p>

            <button
              type="button"
              onClick={() => scrollTo("consultation")}
              data-ocid="about.primary_button"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gold hover:bg-gold-light text-navy-dark font-bold text-sm rounded transition-all duration-200 shadow-gold"
            >
              Book a Session with Ravinder
            </button>
          </motion.div>

          {/* Right: Credentials */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white rounded-xl border border-brand-gray-border p-8 shadow-card">
              <h4 className="text-navy-dark font-bold text-lg mb-6 pb-4 border-b border-brand-gray-border">
                Credentials & Expertise
              </h4>
              <ul className="space-y-4">
                {credentials.map((cred) => (
                  <li key={cred} className="flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      className="text-gold mt-0.5 flex-shrink-0"
                    />
                    <span className="text-brand-gray-text text-sm leading-relaxed">
                      {cred}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 p-4 bg-navy/5 rounded-lg border-l-4 border-gold">
                <p className="text-navy-dark text-sm font-semibold mb-1">
                  &ldquo;Procurement is not a cost center — it's a strategic
                  weapon.&rdquo;
                </p>
                <p className="text-brand-gray-text text-xs">
                  — Ravinder Kapoor
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
