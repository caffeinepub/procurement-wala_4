import { Linkedin, Mail, Phone, Twitter } from "lucide-react";

const footerLinks = {
  Services: [
    { label: "Procurement Consulting", href: "#expertise" },
    { label: "Training & Mentoring", href: "#serve" },
    { label: "IT Procurement", href: "#outsourcing" },
    { label: "Non-IT Procurement", href: "#outsourcing" },
  ],
  Training: [
    { label: "For Freshers", href: "#serve" },
    { label: "1–5 Year Professionals", href: "#serve" },
    { label: "Corporate Training", href: "#serve" },
    { label: "One-to-One Mentoring", href: "#serve" },
  ],
  Outsourcing: [
    { label: "Vendor Management", href: "#outsourcing" },
    { label: "Strategic Sourcing", href: "#outsourcing" },
    { label: "Cost Optimization", href: "#outsourcing" },
    { label: "Contract Negotiation", href: "#outsourcing" },
  ],
  "Contact Us": [
    { label: "Book a Consultation", href: "#consultation" },
    { label: "Email Us", href: "mailto:info@procurementwala.com" },
    { label: "LinkedIn", href: "https://linkedin.com", external: true },
    { label: "WhatsApp", href: "#consultation" },
  ],
};

export function Footer() {
  const scrollTo = (href: string) => {
    if (href.startsWith("#")) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="bg-navy-deeper" aria-label="Site footer">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-sm bg-gold flex items-center justify-center flex-shrink-0">
                <span className="text-navy font-bold text-base leading-none">
                  PW
                </span>
              </div>
              <div>
                <div className="text-white font-bold text-base leading-tight tracking-wide">
                  PROCUREMENT WALA
                </div>
                <div className="text-gold text-xs leading-tight font-medium">
                  By Ravinder Kapoor
                </div>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              India's trusted procurement advisory, mentoring, and outsourcing
              firm. Transforming procurement excellence across IT &amp; Non-IT
              domains.
            </p>
            {/* Social */}
            <div className="flex items-center gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                data-ocid="footer.link"
                className="w-9 h-9 rounded-md bg-white/5 hover:bg-gold/20 border border-white/10 hover:border-gold/40 flex items-center justify-center transition-colors"
              >
                <Linkedin size={15} className="text-white/60 hover:text-gold" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                data-ocid="footer.link"
                className="w-9 h-9 rounded-md bg-white/5 hover:bg-gold/20 border border-white/10 hover:border-gold/40 flex items-center justify-center transition-colors"
              >
                <Twitter size={15} className="text-white/60 hover:text-gold" />
              </a>
              <a
                href="mailto:info@procurementwala.com"
                aria-label="Email"
                data-ocid="footer.link"
                className="w-9 h-9 rounded-md bg-white/5 hover:bg-gold/20 border border-white/10 hover:border-gold/40 flex items-center justify-center transition-colors"
              >
                <Mail size={15} className="text-white/60 hover:text-gold" />
              </a>
              <a
                href="tel:+919999999999"
                aria-label="Phone"
                data-ocid="footer.link"
                className="w-9 h-9 rounded-md bg-white/5 hover:bg-gold/20 border border-white/10 hover:border-gold/40 flex items-center justify-center transition-colors"
              >
                <Phone size={15} className="text-white/60 hover:text-gold" />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-white font-bold text-sm tracking-wide mb-4">
                {heading}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("http") ||
                    link.href.startsWith("mailto") ? (
                      <a
                        href={link.href}
                        target={
                          link.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          link.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        data-ocid="footer.link"
                        className="text-white/50 hover:text-gold text-sm transition-colors"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => scrollTo(link.href)}
                        data-ocid="footer.link"
                        className="text-white/50 hover:text-gold text-sm transition-colors text-left"
                      >
                        {link.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            &copy; {year} Procurement Wala by Ravinder Kapoor. All rights
            reserved.
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              className="text-white/40 hover:text-white/60 text-xs transition-colors"
              data-ocid="footer.link"
            >
              Terms of Service
            </button>
            <span className="text-white/20 text-xs">|</span>
            <button
              type="button"
              className="text-white/40 hover:text-white/60 text-xs transition-colors"
              data-ocid="footer.link"
            >
              Privacy Policy
            </button>
            <span className="text-white/20 text-xs">|</span>
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-gold text-xs transition-colors"
            >
              Built with ❤ caffeine.ai
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
