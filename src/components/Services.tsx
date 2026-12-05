"use client";

import React from "react";
import { Server, Layout, LayoutTemplate, Smartphone, CreditCard, Box } from "lucide-react";
import { motion } from "framer-motion";

interface Service {
  title: string;
  ar: string;
  desc: string;
  icon: React.ReactNode;
  glow: string;
}

export const Services: React.FC = () => {
  const services: Service[] = [
    {
      title: "Mobile App Development",
      ar: "تطوير تطبيقات الموبايل",
      desc: "Building high-quality Android and Flutter applications with clean architecture (MVVM, MVC, MVP) and state management using Bloc, Provider, GetX, and Riverpod.",
      icon: <Smartphone size={22} />,
      glow: "hover:shadow-[0_0_25px_rgba(0,217,255,0.25)] hover:border-primary/40",
    },
    {
      title: "Payments & Integrations",
      ar: "بوابات الدفع والتكاملات",
      desc: "Integrating enterprise payment gateways such as Amazon Payfort, Mada Pay, Tamara, Tabby and Geidea, plus Google Maps, Firebase, and push notifications.",
      icon: <CreditCard size={22} />,
      glow: "hover:shadow-[0_0_25px_rgba(255,200,87,0.25)] hover:border-highlight/40",
    },
    {
      title: "Flutter + Unity 3D",
      ar: "دمج فلاتر مع يونتي",
      desc: "Integrating Flutter apps with Unity Engine for real-time interaction and customization of 3D models directly inside mobile applications.",
      icon: <Box size={22} />,
      glow: "hover:shadow-[0_0_25px_rgba(255,77,157,0.25)] hover:border-accent/40",
    },
    {
      title: "Frontend Development",
      ar: "برمجة الواجهات الأمامية",
      desc: "Engineering highly responsive user interfaces using Next.js, React, and TypeScript with smooth motion transitions.",
      icon: <LayoutTemplate size={22} />,
      glow: "hover:shadow-[0_0_25px_rgba(139,92,246,0.25)] hover:border-secondary/40",
    },
    {
      title: "Responsive Web Design",
      ar: "تصميم مواقع متوافقة",
      desc: "Ensuring pixel-perfect layouts across mobile, tablet, and ultra-wide desktop displays using flexbox grids and fluid media queries.",
      icon: <Layout size={22} />,
      glow: "hover:shadow-[0_0_25px_rgba(255,200,87,0.25)] hover:border-highlight/40",
    },
  ];

  return (
    <section id="services" className="relative py-24 bg-[#050816] overflow-hidden">
      {/* Background neon orb */}
      <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-secondary/5 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono uppercase tracking-widest text-secondary mb-2 font-bold">
            SERVICES // الخدمات المهنية المقدمة
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            What I Can Do For You
          </h3>
          <div className="w-12 h-1 bg-gradient-to-r from-secondary to-accent mx-auto mt-4 rounded-full" />
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, idx) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className={`glass-panel p-6 rounded-2xl flex flex-col justify-between border border-white/5 bg-white/2 backdrop-blur-sm transition-all duration-300 group ${svc.glow}`}
            >
              <div>
                {/* Floating animated icon indicator */}
                <div className="w-12 h-12 rounded-xl border border-white/5 bg-white/5 text-primary group-hover:text-white group-hover:bg-primary/20 group-hover:border-primary/30 flex items-center justify-center mb-6 transition-colors duration-300">
                  {svc.icon}
                </div>

                <h4 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors duration-300">
                  {svc.title}
                </h4>
                
                <span className="text-[10px] font-mono text-white/30 block mb-4 uppercase">
                  {svc.ar}
                </span>

                <p className="text-xs text-white/60 leading-relaxed font-light">
                  {svc.desc}
                </p>
              </div>

              {/* Decorative line bar */}
              <div className="w-8 h-[2px] bg-white/10 mt-6 group-hover:w-full group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-secondary transition-all duration-500 rounded-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
