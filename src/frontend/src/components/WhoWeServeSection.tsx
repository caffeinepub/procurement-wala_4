import { ArrowRight, Briefcase, Building2, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

const audiences = [
  {
    icon: Briefcase,
    title: "Freshers Entering Procurement",
    badge: "Career Starter",
    description:
      "Launch your procurement career with confidence. Our structured mentoring program gives freshers the knowledge, skills, and industry connections to land their first role.",
    features: [
      "Resume & LinkedIn optimization",
      "Interview coaching & mock rounds",
      "Procurement fundamentals training",
      "Industry networking guidance",
    ],
  },
  {
    icon: TrendingUp,
    title: "1–5 Year Professionals",
    badge: "Growth Accelerator",
    description:
      "Accelerate your career growth with expert guidance. Move from execution to strategy with personalized mentoring from a seasoned procurement leader.",
    features: [
      "Strategic procurement skills",
      "Category management expertise",
      "Salary negotiation coaching",
      "Leadership development path",
    ],
  },
  {
    icon: Building2,
    title: "IT Companies & MSMEs",
    badge: "Business Partner",
    description:
      "Outsource your procurement function to experts. We handle IT & Non-IT sourcing, vendor management, and cost optimization so you can focus on your core business.",
    features: [
      "Full procurement outsourcing",
      "Vendor identification & onboarding",
      "Cost savings & negotiation",
      "Process setup & optimization",
    ],
  },
];

export function WhoWeServeSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="serve" className="py-20 lg:py-28 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-gold font-semibold text-xs tracking-widest uppercase mb-3">
            Who We Serve
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy-dark mb-4">
            Solutions for Every Stage
          </h2>
          <p className="text-brand-gray-text text-base max-w-xl mx-auto">
            Whether you're starting your career or scaling your business, we
            have the expertise and methodology to help you succeed.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {audiences.map((audience, i) => (
            <motion.div
              key={audience.title}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="group relative bg-white border border-brand-gray-border rounded-xl overflow-hidden hover:shadow-card-hover transition-all duration-300"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gold opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="p-7">
                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 rounded-lg bg-navy/5 group-hover:bg-gold/10 flex items-center justify-center transition-colors">
                    <audience.icon
                      size={22}
                      className="text-navy group-hover:text-gold transition-colors"
                    />
                  </div>
                  <span className="text-[10px] font-bold tracking-widest uppercase text-gold bg-gold/10 px-2.5 py-1 rounded-full">
                    {audience.badge}
                  </span>
                </div>

                <h3 className="text-navy-dark font-bold text-lg mb-3 leading-tight">
                  {audience.title}
                </h3>
                <p className="text-brand-gray-text text-sm leading-relaxed mb-5">
                  {audience.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {audience.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm text-brand-gray-text"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => scrollTo("consultation")}
                  className="group/btn flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold transition-colors"
                  data-ocid="serve.primary_button"
                >
                  Get Started{" "}
                  <ArrowRight
                    size={14}
                    className="group-hover/btn:translate-x-0.5 transition-transform"
                  />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
