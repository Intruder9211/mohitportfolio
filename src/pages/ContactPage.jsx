import { useState } from 'react';
import { ArrowRight, Phone, Mail, CheckCircle2 } from 'lucide-react';
import MagneticButton from '../components/MagneticButton';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-28 pb-20 bg-[#F8F7F3]">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Info */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#E66A42]" />
              <span className="text-xs font-medium uppercase tracking-widest text-[#77746E]">
                Contact
              </span>
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-5xl leading-[1.08] tracking-[-0.03em] text-[#171717] mb-5">
              Have an Idea?
              <br />
              <span className="text-[#E66A42]">Let&apos;s Make It Real.</span>
            </h1>
            <p className="text-sm sm:text-base text-[#77746E] leading-relaxed mb-8">
              Whether you need a custom Next.js web application, a high-converting
              Shopify or WordPress storefront, or ongoing technical support,
              let&apos;s talk.
            </p>

            <div className="space-y-4">
              <a
                href="https://wa.me/917303061282"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 bg-white border border-[#E8E5DF] hover:border-[#E66A42] rounded-xl p-4 transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-[#F8F7F3] border border-[#E8E5DF] flex items-center justify-center text-[#171717] group-hover:text-[#E66A42]">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-[#77746E]">WhatsApp / Phone</div>
                  <div className="text-sm font-semibold text-[#171717]">
                    +91 7303061282
                  </div>
                </div>
              </a>

              <a
                href="mailto:singhmohit101103@gmail.com"
                className="flex items-center gap-3.5 bg-white border border-[#E8E5DF] hover:border-[#E66A42] rounded-xl p-4 transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-[#F8F7F3] border border-[#E8E5DF] flex items-center justify-center text-[#171717] group-hover:text-[#E66A42]">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-[#77746E]">Email</div>
                  <div className="text-sm font-semibold text-[#171717]">
                    Start a Project Inquiry
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 bg-white border border-[#E8E5DF] rounded-2xl p-7 sm:p-10">
            {submitted ? (
              <div className="py-12 text-center">
                <CheckCircle2 className="w-12 h-12 text-[#E66A42] mx-auto mb-4" />
                <h2 className="font-display font-bold text-2xl text-[#171717] mb-2">
                  Message Received
                </h2>
                <p className="text-sm text-[#77746E] max-w-md mx-auto">
                  Thank you for reaching out. I&apos;ll get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium text-[#171717] mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      className="w-full bg-[#F8F7F3] border border-[#E8E5DF] focus:border-[#E66A42] outline-none rounded-xl px-4 py-3 text-sm text-[#171717]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#171717] mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@company.com"
                      className="w-full bg-[#F8F7F3] border border-[#E8E5DF] focus:border-[#E66A42] outline-none rounded-xl px-4 py-3 text-sm text-[#171717]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#171717] mb-2">
                    Project Type
                  </label>
                  <select className="w-full bg-[#F8F7F3] border border-[#E8E5DF] focus:border-[#E66A42] outline-none rounded-xl px-4 py-3 text-sm text-[#171717]">
                    <option>Full-Stack Web Application (Next.js / React)</option>
                    <option>Shopify / Headless E-commerce</option>
                    <option>WordPress Website &amp; Customization</option>
                    <option>Website Maintenance &amp; Optimization</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#171717] mb-2">
                    Project Details
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell me about your project, timeline, and goals..."
                    className="w-full bg-[#F8F7F3] border border-[#E8E5DF] focus:border-[#E66A42] outline-none rounded-xl px-4 py-3 text-sm text-[#171717] resize-none"
                  />
                </div>

                <MagneticButton
                  type="submit"
                  className="inline-flex items-center gap-2.5 bg-[#171717] hover:bg-[#E66A42] text-white text-sm font-medium px-7 py-3.5 rounded-full transition-colors duration-300 cursor-pointer"
                >
                  <span>Send Message</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
