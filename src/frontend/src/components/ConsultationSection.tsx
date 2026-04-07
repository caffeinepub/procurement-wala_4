import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AlertCircle, CheckCircle, CheckCircle2, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { useActor } from "../hooks/useActor";

const benefits = [
  "Personalized procurement assessment for your business",
  "Identify cost-saving opportunities immediately",
  "Expert guidance from a 15+ year industry veteran",
  "Actionable roadmap tailored to your goals",
  "No obligation — just genuine expert advice",
];

type FormState = "idle" | "loading" | "success" | "error";

export function ConsultationSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { actor } = useActor();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !company.trim() || !message.trim()) {
      setErrorMessage("Please fill in all fields.");
      setFormState("error");
      return;
    }
    if (!actor) {
      setErrorMessage("Connection not ready. Please try again.");
      setFormState("error");
      return;
    }
    setFormState("loading");
    setErrorMessage("");
    try {
      const result = await actor.submitConsultation(
        name,
        email,
        company,
        message,
      );
      if (result) {
        setFormState("success");
        setName("");
        setEmail("");
        setCompany("");
        setMessage("");
      } else {
        setFormState("error");
        setErrorMessage("Submission failed. Please try again.");
      }
    } catch {
      setFormState("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <section
      id="consultation"
      className="py-20 lg:py-28"
      style={{
        background: "linear-gradient(135deg, #F4F6F9 0%, #EEF2F6 100%)",
      }}
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="text-gold font-semibold text-xs tracking-widest uppercase mb-3">
              Free Consultation
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-navy-dark mb-5 leading-tight">
              Partner with the Leader in{" "}
              <span className="text-gold">Procurement Excellence</span>
            </h2>
            <p className="text-brand-gray-text text-base leading-relaxed mb-8">
              Take the first step toward transforming your procurement function.
              Schedule a free consultation with Ravinder Kapoor and discover how
              our expertise can drive measurable results for your organization.
            </p>

            <ul className="space-y-3">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <CheckCircle2
                    size={18}
                    className="text-gold mt-0.5 flex-shrink-0"
                  />
                  <span className="text-brand-gray-text text-sm leading-relaxed">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-10 p-5 bg-navy rounded-xl">
              <p className="text-white/90 text-sm font-semibold mb-1">
                Trusted by professionals at:
              </p>
              <div className="flex flex-wrap gap-3 mt-3">
                {[
                  "TCS",
                  "Infosys",
                  "Wipro",
                  "HCL",
                  "Tech Mahindra",
                  "Accenture India",
                ].map((co) => (
                  <span
                    key={co}
                    className="text-[11px] font-bold text-white/60 tracking-wider uppercase"
                  >
                    {co}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div
              className="bg-white rounded-2xl border border-brand-gray-border shadow-card p-8"
              data-ocid="consultation.card"
            >
              <h3 className="text-navy-dark font-bold text-xl mb-2">
                Request a Free Consultation
              </h3>
              <p className="text-brand-gray-text text-sm mb-7">
                We'll respond within 24 hours.
              </p>

              {formState === "success" ? (
                <div
                  className="flex flex-col items-center justify-center py-12 text-center"
                  data-ocid="consultation.success_state"
                >
                  <CheckCircle size={48} className="text-gold mb-4" />
                  <h4 className="text-navy-dark font-bold text-lg mb-2">
                    Request Submitted!
                  </h4>
                  <p className="text-brand-gray-text text-sm">
                    Thank you. Ravinder will be in touch within 24 hours.
                  </p>
                  <button
                    type="button"
                    className="mt-6 text-sm text-gold font-semibold hover:underline"
                    onClick={() => setFormState("idle")}
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  data-ocid="consultation.modal"
                >
                  <div>
                    <Label
                      htmlFor="consult-name"
                      className="text-navy-dark font-semibold text-sm mb-1.5 block"
                    >
                      Full Name *
                    </Label>
                    <Input
                      id="consult-name"
                      data-ocid="consultation.input"
                      placeholder="Your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="border-brand-gray-border focus:border-gold focus:ring-gold/20"
                      required
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="consult-email"
                      className="text-navy-dark font-semibold text-sm mb-1.5 block"
                    >
                      Work Email *
                    </Label>
                    <Input
                      id="consult-email"
                      type="email"
                      data-ocid="consultation.input"
                      placeholder="your@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="border-brand-gray-border focus:border-gold focus:ring-gold/20"
                      required
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="consult-company"
                      className="text-navy-dark font-semibold text-sm mb-1.5 block"
                    >
                      Company / Organization *
                    </Label>
                    <Input
                      id="consult-company"
                      data-ocid="consultation.input"
                      placeholder="Your company name"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="border-brand-gray-border focus:border-gold focus:ring-gold/20"
                      required
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="consult-message"
                      className="text-navy-dark font-semibold text-sm mb-1.5 block"
                    >
                      How Can We Help? *
                    </Label>
                    <Textarea
                      id="consult-message"
                      data-ocid="consultation.textarea"
                      placeholder="Briefly describe your procurement challenge or goal..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={4}
                      className="border-brand-gray-border focus:border-gold focus:ring-gold/20 resize-none"
                      required
                    />
                  </div>

                  {formState === "error" && (
                    <div
                      className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg"
                      data-ocid="consultation.error_state"
                    >
                      <AlertCircle
                        size={15}
                        className="text-red-500 flex-shrink-0"
                      />
                      <p className="text-red-600 text-xs">{errorMessage}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={formState === "loading"}
                    data-ocid="consultation.submit_button"
                    className="w-full flex items-center justify-center gap-2 py-3 bg-gold hover:bg-gold-light disabled:opacity-60 disabled:cursor-not-allowed text-navy-dark font-bold text-sm rounded transition-all duration-200 shadow-gold"
                  >
                    {formState === "loading" ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      "Submit Request"
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
