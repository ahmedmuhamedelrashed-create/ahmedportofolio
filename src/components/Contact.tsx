"use client";

import React, { useState } from "react";
import { Mail, MapPin, Send, CheckCircle2 } from "lucide-react";
import { Github } from "@/components/icons";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    
    // Simulate API Request
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitted(true);
    
    // Fire Confetti!
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#00D9FF", "#8B5CF6", "#FF4D9D"],
    });

    // Reset Form
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    // Reset Success Alert after 5 seconds
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="relative py-24 bg-[#050816] overflow-hidden">
      {/* Background neon elements */}
      <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary mb-2 font-bold">
            GET IN TOUCH // التواصل الرقمي
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Let's Work Together
          </h3>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
        </div>

        {/* Content Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Glass Contact Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="glass-panel p-6 md:p-8 rounded-2xl relative"
            >
              <h4 className="text-xl font-bold text-white mb-6">
                Transmit a Message
              </h4>

              {submitted && (
                <div className="mb-6 p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 flex items-center gap-3 text-xs font-mono">
                  <CheckCircle2 size={16} />
                  <span>TRANSMISSION SECURED: Message sent successfully! 🎉</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col">
                    <label htmlFor="name" className="text-[10px] font-mono text-white/40 uppercase mb-2">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Ahmed"
                      className="px-4 py-3 rounded-xl border border-white/5 bg-[#02040a]/40 text-sm text-white placeholder-white/20 focus:outline-none focus:border-primary focus:shadow-[0_0_15px_var(--glow-color)] transition-all duration-300"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label htmlFor="email" className="text-[10px] font-mono text-white/40 uppercase mb-2">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="e.g. user@domain.com"
                      className="px-4 py-3 rounded-xl border border-white/5 bg-[#02040a]/40 text-sm text-white placeholder-white/20 focus:outline-none focus:border-primary focus:shadow-[0_0_15px_var(--glow-color)] transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="flex flex-col">
                  <label htmlFor="subject" className="text-[10px] font-mono text-white/40 uppercase mb-2">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Freelance Proposal"
                    className="px-4 py-3 rounded-xl border border-white/5 bg-[#02040a]/40 text-sm text-white placeholder-white/20 focus:outline-none focus:border-primary focus:shadow-[0_0_15px_var(--glow-color)] transition-all duration-300"
                  />
                </div>

                <div className="flex flex-col">
                  <label htmlFor="message" className="text-[10px] font-mono text-white/40 uppercase mb-2">Message Payload</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Enter message details here..."
                    className="px-4 py-3 rounded-xl border border-white/5 bg-[#02040a]/40 text-sm text-white placeholder-white/20 focus:outline-none focus:border-primary focus:shadow-[0_0_15px_var(--glow-color)] transition-all duration-300 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold text-xs tracking-wider uppercase shadow-lg shadow-primary/25 hover:scale-[1.01] active:scale-95 disabled:opacity-50 transition-all duration-300 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                      SECURE CONNECTING...
                    </>
                  ) : (
                    <>
                      <Send size={14} className="animate-pulse" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>

          {/* Right Column: Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Email Card */}
            <a
              href="mailto:ahmedmarraba@gmail.com"
              className="glass-panel p-6 rounded-2xl flex items-center gap-4 hover:border-primary/30 hover:shadow-[0_0_20px_var(--glow-color)] transition-all duration-300 cursor-pointer group"
            >
              <div className="p-3.5 rounded-xl border border-white/5 bg-white/5 text-primary group-hover:text-white group-hover:bg-primary/20 transition-colors">
                <Mail size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] font-mono text-white/30 uppercase">DIRECT EMAIL</span>
                <span className="text-sm font-semibold text-white mt-1 group-hover:text-primary transition-colors">
                  ahmedmarraba@gmail.com
                </span>
              </div>
            </a>

            {/* Location Card */}
            <div className="glass-panel p-6 rounded-2xl flex items-center gap-4 border border-white/5">
              <div className="p-3.5 rounded-xl border border-white/5 bg-white/5 text-secondary">
                <MapPin size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] font-mono text-white/30 uppercase">GEOGRAPHIC ZONE</span>
                <span className="text-sm font-semibold text-white mt-1">
                  Egypt 🇪🇬
                </span>
              </div>
            </div>

            {/* Social Buttons Stack */}
            <div className="grid grid-cols-1 gap-4">
              <a
                href="https://github.com/ahmedmuhamedelrashed-create"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel p-5 rounded-2xl text-center hover:border-primary/30 hover:shadow-[0_0_15px_var(--glow-color)] transition-all duration-300 cursor-pointer group"
              >
                <Github size={20} className="mx-auto mb-2 text-primary group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-mono text-white/40 block">GITHUB</span>
                <span className="text-xs font-bold text-white mt-1 block break-all">ahmedmuhamedelrashed-create</span>
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
