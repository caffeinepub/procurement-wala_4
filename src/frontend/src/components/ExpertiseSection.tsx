import {
  ArrowRight,
  Code2,
  GraduationCap,
  Package,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

const services = [
  {
    icon: TrendingUp,
    tag: "PROCUREMENT CONSULTING",
    title: "Strategic Procurement",
    description:
      "End-to-end supply chain optimization, cost reduction strategies, and vendor management frameworks used by Fortune 500 companies.",
    points: [
      "Supply Chain Optimization",
      "Cost Reduction & Savings",
      "Vendor Management",
    ],
    href: "#consultation",
  },
  {
    icon: GraduationCap,
    tag: "TRAINING & MENTORING",
    title: "Career Mentoring",
    description:
      "One-to-one personalized coaching and mentoring designed for freshers and 1-5 year professionals in procurement & supply chain.",
    points: [
      "One-to-One Coaching",
      "Career Roadmap Guidance",
      "Interview Preparation",
    ],
    href: "#serve",
  },
  {
    icon: Package,
    tag: "PROCUREMENT OUTSOURCING",
    title: "Outsourcing Partner",
    description:
      "Full-spectrum IT and Non-IT procurement outsourcing services tailored for startups, MSMEs, and growing IT enterprises.",
    points: [
      "IT & Non-IT Procurement",
      "Startup & MSME Support",
      "Cost-Effective Models",
    ],
    href: "#outsourcing",
  },
  {
    icon: Code2,
    tag: "SOFTWARE DEVELOPMENT",
    title: "Tech Partnerships",
    description:
      "Strategic IT firm partnerships and software development procurement support for digital transformation initiatives.",
    points: [
      "Tech Vendor Selection",
      "IT Firm Solutions",
      "Digital Transformation",
    ],
    href: "#outsourcing",
  },
];

export function ExpertiseSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="expertise" className="py-20 lg:py-28 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-gold font-semibold text-xs tracking-widest uppercase mb-3">
            What We Do
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy-dark mb-4">
            Our Expertise
          </h2>
          <p className="text-brand-gray-text text-base max-w-xl mx-auto">
            Comprehensive procurement solutions built on global best practices
            from industry leaders.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.tag}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-white border border-brand-gray-border rounded-lg p-6 hover:shadow-card-hover hover:border-gold/30 transition-all duration-300 cursor-pointer"
              onClick={() => scrollTo(service.href)}
            >
              <div className="w-12 h-12 rounded-md bg-navy/5 group-hover:bg-gold/10 flex items-center justify-center mb-5 transition-colors">
                <service.icon
                  size={22}
                  className="text-navy group-hover:text-gold transition-colors"
                />
              </div>
              <p className="text-gold text-[10px] font-bold tracking-widest uppercase mb-2">
                {service.tag}
              </p>
              <h3 className="text-navy-dark font-bold text-lg mb-3">
                {service.title}
              </h3>
              <p className="text-brand-gray-text text-sm leading-relaxed mb-4">
                {service.description}
              </p>
              <ul className="space-y-1.5 mb-5">
                {service.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2 text-xs text-brand-gray-text"
                  >
                    <span className="mt-1 w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-1 text-gold text-sm font-semibold group-hover:gap-2 transition-all">
                Learn More <ArrowRight size={14} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
