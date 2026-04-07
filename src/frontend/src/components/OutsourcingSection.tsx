import {
  DollarSign,
  FileText,
  Monitor,
  Package,
  Search,
  Users2,
} from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

const services = [
  {
    icon: Monitor,
    title: "IT Procurement",
    description:
      "Hardware, software, cloud services, IT infrastructure sourcing and vendor management for technology companies.",
  },
  {
    icon: Package,
    title: "Non-IT Procurement",
    description:
      "Office supplies, facilities management, professional services, and indirect spend optimization.",
  },
  {
    icon: Users2,
    title: "Vendor Management",
    description:
      "End-to-end vendor lifecycle — onboarding, performance tracking, relationship management, and compliance.",
  },
  {
    icon: DollarSign,
    title: "Cost Optimization",
    description:
      "Systematic cost reduction through spend analysis, negotiation strategies, and contract optimization.",
  },
  {
    icon: Search,
    title: "Strategic Sourcing",
    description:
      "Data-driven sourcing strategies that align procurement with business goals and market opportunities.",
  },
  {
    icon: FileText,
    title: "Contract Negotiation",
    description:
      "Expert negotiation support and contract management to protect your interests and deliver savings.",
  },
];

export function OutsourcingSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="outsourcing" className="py-20 lg:py-28 bg-navy-dark" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-gold font-semibold text-xs tracking-widest uppercase mb-3">
            Outsourcing Services
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Your Procurement Partner
          </h2>
          <p className="text-white/60 text-base max-w-xl mx-auto">
            Full-spectrum procurement outsourcing. From strategic sourcing to
            contract execution — we manage it all so you can focus on growth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-gold/30 rounded-xl p-6 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-lg bg-gold/10 group-hover:bg-gold/20 flex items-center justify-center mb-4 transition-colors">
                <service.icon size={20} className="text-gold" />
              </div>
              <h3 className="text-white font-bold text-base mb-2">
                {service.title}
              </h3>
              <p className="text-white/55 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <button
            type="button"
            onClick={() => scrollTo("consultation")}
            data-ocid="outsourcing.primary_button"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gold hover:bg-gold-light text-navy-dark font-bold text-sm rounded transition-all duration-200 shadow-gold"
          >
            Discuss Your Outsourcing Needs
          </button>
        </motion.div>
      </div>
    </section>
  );
}
