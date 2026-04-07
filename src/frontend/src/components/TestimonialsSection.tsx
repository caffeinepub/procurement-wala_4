import { Quote } from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import type { Testimonial } from "../backend.d";
import { useListTestimonials } from "../hooks/useQueries";

const mockTestimonials: Testimonial[] = [
  {
    author: "Priya Sharma",
    role: "Senior Procurement Manager",
    company: "TCS",
    quote:
      "Ravinder's mentoring completely transformed my career trajectory. Within 6 months of his guidance, I moved from an executive role to a manager position. His practical approach and industry insights are unmatched.",
  },
  {
    author: "Arjun Mehta",
    role: "Procurement Lead",
    company: "Infosys",
    quote:
      "The procurement outsourcing service from Procurement Wala saved us over 25% on IT spends in the first year. Ravinder's team is professional, responsive, and deeply knowledgeable about vendor ecosystems.",
  },
  {
    author: "Sneha Patel",
    role: "Fresher – now Supply Chain Analyst",
    company: "Wipro",
    quote:
      "As a fresher with zero industry knowledge, I was lost. Ravinder's structured program gave me clarity, confidence, and a job offer within 3 months. Best investment I made in my career.",
  },
];

function TestimonialCard({
  testimonial,
  index,
}: { testimonial: Testimonial; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white border border-brand-gray-border rounded-xl p-7 shadow-card hover:shadow-card-hover transition-shadow"
    >
      <Quote size={28} className="text-gold/30 mb-4" />
      <p className="text-brand-gray-text text-sm leading-relaxed mb-6 italic">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="flex items-center gap-3 pt-4 border-t border-brand-gray-border">
        <div className="w-10 h-10 rounded-full bg-navy/10 flex items-center justify-center flex-shrink-0">
          <span className="text-navy font-bold text-sm">
            {testimonial.author.charAt(0)}
          </span>
        </div>
        <div>
          <p className="text-navy-dark font-bold text-sm">
            {testimonial.author}
          </p>
          <p className="text-brand-gray-text text-xs">
            {testimonial.role}, {testimonial.company}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { data: backendTestimonials } = useListTestimonials();

  const allTestimonials =
    backendTestimonials && backendTestimonials.length > 0
      ? backendTestimonials
      : mockTestimonials;

  return (
    <section
      id="testimonials"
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
            Client Stories
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy-dark mb-4">
            What Our Clients Say
          </h2>
          <p className="text-brand-gray-text text-base max-w-xl mx-auto">
            Real outcomes from real professionals and businesses who partnered
            with Procurement Wala.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {allTestimonials.map((t, i) => (
            <TestimonialCard
              key={`${t.author}-${i}`}
              testimonial={t}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
