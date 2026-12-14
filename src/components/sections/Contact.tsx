import { useState } from "react";
import { Phone, MapPin, Mail, Clock, ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import { servicesList } from "./Services";
import { submitLeadForm } from "@/lib/submit-lead";
import { trackEmailClick, trackPhoneClick } from "@/lib/conversion-tracking";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    details: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      alert("Please fill out all required fields.");
      return;
    }

    setIsSubmitting(true);
    try {
      await submitLeadForm({
        formType: "Contact Message",
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        service: formData.service,
        details: formData.details,
      });

      setSubmitted(true);
    } catch (error: any) {
      console.error(error);
      alert(`Oops! There was a problem submitting your form: ${error.message || "Please try again or call us at (732) 673-1569"}`);
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <section id="contact" className="py-[60px] px-4 text-white cv-auto" style={{ backgroundColor: "#008000" }}>
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Contact Info */}
        <div className="lg:col-span-6">
          <span
            className="inline-flex items-center px-6 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5 bg-white text-[#008000]"
          >
            CONTACT US
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-4 leading-tight">
            Feel Free To Contact Us For Any Kind Of Query
          </h2>
          <p className="text-white/80 text-base mb-8 leading-relaxed">
            We're here to answer your questions, discuss your vision, and provide a detailed, no-pressure estimate.
          </p>

          <div className="space-y-4">
            <div className="bg-white/10 border border-white/10 rounded-2xl p-5 flex items-start gap-4 shadow-sm hover:bg-white/15 transition-colors">
              <div className="size-11 rounded-full flex items-center justify-center shrink-0 bg-white text-[#008000]">
                <Phone className="size-5" aria-hidden="true" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-white/60 font-bold mb-0.5">Phone Number</div>
                <a
                  href="tel:7326731569"
                  onClick={() => trackPhoneClick("contact_section")}
                  className="font-semibold text-white hover:text-white/80 transition-colors"
                >
                  (732) 673-1569
                </a>
              </div>
            </div>

            <div className="bg-white/10 border border-white/10 rounded-2xl p-5 flex items-start gap-4 shadow-sm hover:bg-white/15 transition-colors">
              <div className="size-11 rounded-full flex items-center justify-center shrink-0 bg-white text-[#008000]">
                <MapPin className="size-5" aria-hidden="true" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-white/60 font-bold mb-0.5">Address</div>
                <a
                  href="https://www.google.com/maps/place/735+Hulses+Corner+Rd,+Howell+Township,+NJ+07731"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white hover:text-white/80 transition-colors"
                >
                  735 Hulses Corner Rd, Howell Township, NJ 07731
                </a>
              </div>
            </div>

            <div className="bg-white/10 border border-white/10 rounded-2xl p-5 flex items-start gap-4 shadow-sm hover:bg-white/15 transition-colors">
              <div className="size-11 rounded-full flex items-center justify-center shrink-0 bg-white text-[#008000]">
                <Mail className="size-5" aria-hidden="true" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-white/60 font-bold mb-0.5">Email Address</div>
                <a
                  href="mailto:jhaycconstruction@gmail.com"
                  onClick={() => trackEmailClick("contact_section")}
                  className="font-semibold text-white hover:text-white/80 transition-colors"
                >
                  jhaycconstruction@gmail.com
                </a>
              </div>
            </div>

            <div className="bg-white/10 border border-white/10 rounded-2xl p-5 flex items-start gap-4 shadow-sm hover:bg-white/15 transition-colors">
              <div className="size-11 rounded-full flex items-center justify-center shrink-0 bg-white text-[#008000]">
                <Clock className="size-5" aria-hidden="true" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-white/60 font-bold mb-0.5">Working Hours</div>
                <div className="font-semibold text-white">Mon - Fri: 8:00 AM - 6:00 PM | Sat: 9:00 AM - 2:00 PM | Sun: Closed</div>
              </div>
            </div>

            <div className="bg-white/10 border border-white/10 rounded-2xl p-5 flex items-center gap-4 shadow-sm">
              <ShieldCheck className="size-10 text-white" aria-hidden="true" />
              <div className="text-sm">
                <div className="font-bold text-white">Licensed, Insured & Bonded</div>
                <div className="text-white/70 text-xs">Your protection, our promise.</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Modern Form Card (Sticky on desktop) */}
        <div className="lg:col-span-6 lg:sticky lg:top-28 bg-white rounded-[2rem] p-8 md:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.15)] border border-gray-100">
          {submitted ? (
            <div className="text-center py-10">
              <div className="size-16 rounded-full bg-green-100 text-[#008000] flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="size-10" aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-2xl mb-4 text-gray-900">Message Sent!</h3>
              <p className="text-gray-600 mb-8">We've received your request and will respond within 24 hours.</p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-[#008000] font-bold text-sm hover:underline cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <>
              <h3 className="font-display font-bold text-2xl mb-6 text-gray-900">Get a Free Estimate</h3>
              <form className="space-y-5" onSubmit={handleFormSubmit} noValidate>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                      Your Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#008000] focus:ring-2 focus:ring-[#008000]/10 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      inputMode="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john@example.com"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#008000] focus:ring-2 focus:ring-[#008000]/10 transition-all"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      inputMode="tel"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="(732) 673-1569"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#008000] focus:ring-2 focus:ring-[#008000]/10 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-service" className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                      Select Service
                    </label>
                    <div className="relative">
                      <select
                        id="contact-service"
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-[#008000] focus:ring-2 focus:ring-[#008000]/10 transition-all appearance-none cursor-pointer"
                      >
                        <option value="">Select Service</option>
                        {servicesList.map((s) => (
                          <option key={s.title} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500" aria-hidden="true">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                          <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-details" className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                    Project Details
                  </label>
                  <textarea
                    id="contact-details"
                    name="details"
                    rows={4}
                    value={formData.details}
                    onChange={handleInputChange}
                    placeholder="Tell us about your project (e.g. size, timeline, specific requests)..."
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#008000] focus:ring-2 focus:ring-[#008000]/10 transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full text-white font-bold py-4 rounded-xl hover:shadow-[0_8px_30px_rgba(0,128,0,0.3)] transition-all flex items-center justify-center gap-2 hover:scale-[1.01] cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                  style={{ backgroundColor: "#008000" }}
                >
                  {isSubmitting ? (
                    <span>Sending Message...</span>
                  ) : (
                    <>
                      Send Message <ArrowRight className="size-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
