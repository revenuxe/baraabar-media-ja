"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { serviceList } from "@/data/serviceDetails";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const leadSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(200, "Name is too long"),
  email: z
    .string()
    .trim()
    .email("Invalid email address")
    .max(255, "Email is too long"),
  phone: z
    .string()
    .trim()
    .min(6, "Phone is required")
    .max(30, "Phone number is too long"),
  project_type: z.string().trim().min(1, "Project type is required").max(100),
  brand: z.string().trim().max(200).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

const projectTypes = [
  ...serviceList.map((item) => item.title),
  "Free SEO audit",
  "Not sure, need guidance",
];

interface ContactFormProps {
  defaultProjectType?: string;
  standalone?: boolean;
  brief?: string;
}

const ContactForm = ({
  defaultProjectType,
  standalone,
  brief,
}: ContactFormProps) => {
  const Heading = standalone ? "h1" : "h2";
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [projectType, setProjectType] = useState(defaultProjectType || "");
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get(
      "service",
    );
    if (!defaultProjectType && requested && projectTypes.includes(requested))
      setProjectType(requested);
  }, [defaultProjectType]);
  const [brand, setBrand] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const result = leadSchema.safeParse({
      full_name: fullName,
      email,
      phone,
      project_type: projectType,
      brand,
      message,
    });

    if (!result.success) {
      toast({
        title: "Validation Error",
        description: result.error.errors[0]?.message || "Invalid input",
        variant: "destructive",
      });
      setSubmitting(false);
      return;
    }

    const v = result.data;
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      const { error } = await supabase.from("leads").insert({
        full_name: v.full_name,
        email: v.email,
        phone: v.phone,
        project_type: v.project_type,
        brand: v.brand || null,
        message: v.message || null,
      });

      if (error) throw error;
    } catch {
      setSubmitting(false);
      toast({
        title: "Something went wrong",
        description: "Please try again.",
        variant: "destructive",
      });
      return;
    }

    const navigateToThankYou = () => window.location.assign("/thank-you");
    if (!window.gtag) {
      navigateToThankYou();
      return;
    }

    let navigated = false;
    const finishNavigation = () => {
      if (navigated) return;
      navigated = true;
      navigateToThankYou();
    };

    window.gtag("event", "conversion", {
      send_to: "AW-18430311742/57C9CI6HjNAdEL76oNRE",
      value: 1.0,
      currency: "INR",
      event_callback: finishNavigation,
      event_timeout: 2000,
    });
    window.setTimeout(finishNavigation, 2500);
  };

  const inputClass =
    "w-full px-4 py-3.5 rounded-xl border border-white/15 bg-background/70 text-foreground text-base placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/60 focus:border-accent/60 transition-all";
  const labelClass = "block text-sm font-medium text-card-foreground mb-1.5";

  return (
    <section
      id="contact-form"
      className="relative py-10 sm:py-14 md:py-20 px-4 sm:px-6 lg:px-12 overflow-hidden"
    >
      <div
        className={
          brief
            ? "section-shell inquiry service-inquiry"
            : "section-shell inquiry"
        }
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-left mb-7 md:mb-10"
        >
          <Heading className="text-4xl mb-5">
            <mark>Contact Us</mark>
          </Heading>
          <p className="text-primary-foreground/70 text-sm sm:text-base max-w-md leading-relaxed">
            {brief
              ? "For a more useful reply, include " + brief + "."
              : "Tell us what you want your website or next campaign to achieve."}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="bg-card/95 backdrop-blur-xl border border-white/15 rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-10 shadow-2xl shadow-black/30"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="lead-name" className={labelClass}>
                Full Name
              </label>
              <input
                id="lead-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your name"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="lead-email" className={labelClass}>
                Email
              </label>
              <input
                id="lead-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@brand.com"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="lead-phone" className={labelClass}>
                Phone / WhatsApp
              </label>
              <input
                id="lead-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                required
                className={inputClass}
              />
            </div>

            {brief ? (
              <p className="text-sm text-white">
                Enquiry for{" "}
                <strong className="text-accent">{projectType}</strong>
              </p>
            ) : (
              <>
                <div>
                  <label htmlFor="lead-service" className={labelClass}>
                    Which service interests you?
                  </label>
                  <div className="relative">
                    <select
                      id="lead-service"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      required
                      className={`${inputClass} appearance-none cursor-pointer`}
                    >
                      <option
                        value=""
                        disabled
                        className="text-foreground bg-card"
                      >
                        Select project type
                      </option>
                      {projectTypes.map((opt) => (
                        <option
                          key={opt}
                          value={opt}
                          className="text-foreground bg-card"
                        >
                          {opt}
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg
                        width="12"
                        height="8"
                        viewBox="0 0 12 8"
                        fill="none"
                        className="text-primary-foreground/50"
                      >
                        <path
                          d="M1 1.5L6 6.5L11 1.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="lead-company" className={labelClass}>
                    Brand / Company (optional)
                  </label>
                  <input
                    id="lead-company"
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="Brand name & industry"
                    className={inputClass}
                  />
                </div>
              </>
            )}
            <div>
              <label htmlFor="lead-message" className={labelClass}>
                Tell us about your project (optional)
              </label>
              <textarea
                id="lead-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Goals, references, timeline, budget…"
                rows={4}
                className={inputClass}
              />
            </div>

            <div className="pt-3">
              <p className="mb-3 text-sm">
                We use these details to respond to your enquiry. See our{" "}
                <a href="/privacy-policy" className="underline" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-accent text-black font-semibold text-base py-4 rounded-full hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-lg shadow-black/10 disabled:opacity-60"
              >
                {submitting ? (
                  <span className="inline-flex items-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending…
                  </span>
                ) : brief ? (
                  "Send enquiry"
                ) : (
                  "Start My Project"
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactForm;
