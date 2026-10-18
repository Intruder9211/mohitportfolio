import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import Alert from "../components/Alert";
import { Particles } from "../components/Particles";
import CopyEmailButton from "../components/CopyEmailButton";
import { Globe } from "../components/globe";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertType, setAlertType] = useState("success");
  const [alertMessage, setAlertMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const showAlertMessage = (type, message) => {
    setAlertType(type);
    setAlertMessage(message);
    setShowAlert(true);
    setTimeout(() => {
      setShowAlert(false);
    }, 5000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await emailjs.send(
        "service_79b0nyj",
        "template_17us8im",
        {
          from_name: formData.name,
          to_name: "Mohit",
          from_email: formData.email,
          to_email: "singhmohit101103@gmail.com",
          message: `${formData.subject ? `[Subject: ${formData.subject}]\n\n` : ""}${formData.message}`,
        },
        "pn-Bw_mS1_QQdofuV"
      );
      setIsLoading(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
      showAlertMessage("success", "Your message has been sent successfully! I'll get back to you shortly.");
    } catch (error) {
      setIsLoading(false);
      console.error(error);
      showAlertMessage("danger", "Something went wrong! Please try again or email me directly.");
    }
  };

  return (
    <div className="pt-28 pb-20 c-space min-h-screen relative overflow-hidden">
      <Particles
        className="absolute inset-0 -z-10"
        quantity={80}
        ease={80}
        color={"#ffffff"}
        refresh
      />

      {showAlert && <Alert type={alertType} text={alertMessage} />}

      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 mb-4 text-xs font-semibold uppercase tracking-wider rounded-full bg-white/5 border border-white/10 text-lavender">
          <span className="w-2 h-2 rounded-full bg-mint animate-pulse" />
          Get in Touch
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-4">
          Let's Build Something Meaningful.
        </h1>
        <p className="text-neutral-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Have an interesting idea, a product to build, or an engineering opportunity to discuss? I'd love to hear from you.
        </p>
      </div>

      {/* 2-Column Layout (Info Cards on Left, Form on Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-6xl mx-auto items-start">
        {/* Left Side: Contact Information & Direct Channels */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="p-6 rounded-3xl bg-gradient-to-b from-[#101436]/90 to-primary/90 border border-white/10 backdrop-blur-xl shadow-xl">
            <h3 className="text-xl font-bold text-white mb-4">Direct Contact Info</h3>
            
            <ul className="flex flex-col gap-4 text-sm text-neutral-300">
              <li className="flex items-center justify-between pb-3 border-b border-white/5">
                <div>
                  <span className="text-[11px] font-mono text-neutral-400 uppercase block">Email Address</span>
                  <a href="mailto:singhmohit101103@gmail.com" className="text-white hover:text-lavender transition-colors font-medium">
                    singhmohit101103@gmail.com
                  </a>
                </div>
                <CopyEmailButton />
              </li>

              <li className="pb-3 border-b border-white/5">
                <span className="text-[11px] font-mono text-neutral-400 uppercase block">Location</span>
                <span className="text-white font-medium">Ghaziabad, Delhi NCR, India</span>
              </li>

              <li className="pb-3 border-b border-white/5">
                <span className="text-[11px] font-mono text-neutral-400 uppercase block">Timezone</span>
                <span className="text-white font-medium">Asia/Kolkata (IST · UTC+5:30)</span>
              </li>

              <li>
                <span className="text-[11px] font-mono text-neutral-400 uppercase block mb-1">Profiles</span>
                <div className="flex flex-wrap gap-2">
                  <a
                    href="https://github.com/Intruder9211"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 rounded-full bg-white/5 border border-white/10 hover:border-lavender text-xs text-neutral-200"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href="https://www.linkedin.com/in/mohit-singhintruder9211/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 rounded-full bg-white/5 border border-white/10 hover:border-lavender text-xs text-neutral-200"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href="https://wa.me/917303061282?text=Can%20we%20work%20together%3F"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 rounded-full bg-white/5 border border-white/10 hover:border-lavender text-xs text-neutral-200"
                  >
                    WhatsApp ↗
                  </a>
                </div>
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-3xl bg-gradient-to-b from-[#101436]/60 to-primary/70 border border-white/10 backdrop-blur-xl shadow-xl flex items-center justify-between">
            <div>
              <span className="text-xs font-mono uppercase text-mint tracking-wider font-semibold block mb-1">
                ● Status
              </span>
              <h4 className="text-lg font-bold text-white">Open to Opportunities</h4>
              <p className="text-xs text-neutral-400 mt-1">Full-time, contract, or advisory.</p>
            </div>
            <div className="w-20 h-20 relative pointer-events-none">
              <Globe />
            </div>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <div className="lg:col-span-7 p-8 rounded-3xl bg-gradient-to-b from-[#101436]/90 via-[#0a0d24]/95 to-primary border border-white/10 backdrop-blur-2xl shadow-2xl">
          <h3 className="text-2xl font-bold text-white mb-2">Send a Message</h3>
          <p className="text-sm text-neutral-400 mb-6">
            Fill out the form below and I will respond to your inquiry within 24 hours.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="text-xs font-mono uppercase tracking-wider text-neutral-300 block mb-1.5">
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Rahul Sharma"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-neutral-500 focus:outline-none focus:border-lavender focus:ring-1 focus:ring-lavender transition-all"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="text-xs font-mono uppercase tracking-wider text-neutral-300 block mb-1.5">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="rahul@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-neutral-500 focus:outline-none focus:border-lavender focus:ring-1 focus:ring-lavender transition-all"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="text-xs font-mono uppercase tracking-wider text-neutral-300 block mb-1.5">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Project discussion / Full-time role"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-neutral-500 focus:outline-none focus:border-lavender focus:ring-1 focus:ring-lavender transition-all"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="text-xs font-mono uppercase tracking-wider text-neutral-300 block mb-1.5">
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about what you are building or looking to collaborate on..."
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-neutral-500 focus:outline-none focus:border-lavender focus:ring-1 focus:ring-lavender transition-all resize-y"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="mt-2 w-full py-4 rounded-xl text-base font-semibold bg-gradient-to-r from-royal to-lavender text-white shadow-xl shadow-lavender/30 hover:opacity-95 cursor-pointer disabled:opacity-50 transition-all"
            >
              {!isLoading ? "Send Message 🚀" : "Sending Message..."}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
