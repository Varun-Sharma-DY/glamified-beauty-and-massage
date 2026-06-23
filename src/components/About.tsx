import React from "react";
import { Award, Star, Heart, CheckCircle2 } from "lucide-react";
import { SALON_INFO } from "../data";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-16 bg-[#FCFAF8] relative overflow-hidden text-[#333333]">
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-[#EFE7E2] opacity-50 blur-3xl -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="about-wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Portrait Image Frame beside Text on Desktop, above on Mobile */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col"
            id="about-portrait-wrap"
          >
            <div className="relative bg-white rounded-xl p-2.5 shadow-md border border-gray-100 flex flex-col h-auto max-w-sm sm:max-w-md mx-auto lg:mx-0 select-none" id="about-img-box">
              <img
                src="/portfolio/owner.jpeg"
                alt="Georgia – Founder, Nail Artist & Beauty Therapist"
                className="w-full h-auto object-contain rounded-lg transform hover:scale-[1.01] transition-transform duration-500"
                loading="eager"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1596415901613-321800c1fdf1?q=80&w=700&auto=format&fit=crop";
                }}
              />
              <div className="pt-3 pb-1 text-center" id="about-owner-caption">
                <p className="font-serif italic text-xs sm:text-sm font-bold text-gray-800 leading-normal">
                  "Georgia – Founder, Nail Artist & Beauty Therapist"
                </p>
              </div>
            </div>
          </motion.div>

          {/* About Text details and cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col justify-center"
            id="about-text-box"
          >
            <div className="mb-4 text-xs font-sans uppercase tracking-[0.2em] font-bold text-[#D9C5A1]">
              The Artist Behind The Work
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#333333] font-bold mb-8">
              Meet Georgia
            </h2>

            <div className="space-y-4 font-sans text-sm sm:text-base text-gray-800 font-semibold leading-relaxed max-w-2xl" id="about-paragraphs">
              <p>
                Georgia is a highly-rated beauty therapist and nail artist based in Norwich, known for exceptional attention to detail, creative nail artistry, luxury beauty treatments, and outstanding customer care.
              </p>
              <p>
                Over the years she has built a loyal client base through professionalism, creativity, hygiene standards, and consistently beautiful results.
              </p>
              <p>
                Her clients regularly praise her ability to transform nail ideas into reality while creating a relaxing and welcoming experience.
              </p>
            </div>

            {/* Achievement Glassmorphism Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-10" id="about-stats-deck">
              
              <div className="p-5 rounded-xl bg-white border border-[#F6E6E8] shadow-sm flex flex-col justify-center" id="stat-card-stars">
                <div className="flex items-center gap-1 text-[#D9C5A1] mb-1">
                  <Star className="w-4 h-4 fill-[#D9C5A1] text-[#D9C5A1]" />
                  <span className="font-sans text-sm font-bold text-[#333333]">4.9 / 5</span>
                </div>
                <span className="font-sans text-[10px] sm:text-xs text-gray-700 font-bold uppercase tracking-wider">
                  76+ Reviews
                </span>
              </div>

              <div className="p-5 rounded-xl bg-white border border-[#F6E6E8] shadow-sm flex flex-col justify-center" id="stat-card-treatments">
                <span className="font-serif text-lg font-bold text-[#D9C5A1] mb-1">
                  {SALON_INFO.stats.treatmentsCount}
                </span>
                <span className="font-sans text-[10px] sm:text-xs text-gray-700 font-bold uppercase tracking-wider">
                  Treatments Done
                </span>
              </div>

              <div className="p-5 rounded-xl bg-white border border-[#F6E6E8] shadow-sm col-span-2 md:col-span-1 flex flex-col justify-center" id="stat-card-exp">
                <span className="font-sans text-sm font-bold text-[#333333] mb-1">
                  {SALON_INFO.stats.experience}
                </span>
                <span className="font-sans text-[10px] sm:text-xs text-gray-700 font-bold uppercase tracking-wider">
                  Active Experience
                </span>
              </div>

            </div>

            {/* Key trust checklist */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3" id="about-badges-grid">
              <div className="flex items-center space-x-2 text-xs font-sans font-bold text-gray-700">
                <CheckCircle2 className="w-4 h-4 text-[#E8C7CC] shrink-0" />
                <span>UK Hair & Beauty Finalist 2022</span>
              </div>
              <div className="flex items-center space-x-2 text-xs font-sans font-bold text-gray-700">
                <CheckCircle2 className="w-4 h-4 text-[#E8C7CC] shrink-0" />
                <span>Certified BIAB Nail Care Specialist</span>
              </div>
              <div className="flex items-center space-x-2 text-xs font-sans font-bold text-gray-700">
                <CheckCircle2 className="w-4 h-4 text-[#E8C7CC] shrink-0" />
                <span>Aromatherapy & Swedish Body Therapy</span>
              </div>
              <div className="flex items-center space-x-2 text-xs font-sans font-bold text-gray-700">
                <CheckCircle2 className="w-4 h-4 text-[#E8C7CC] shrink-0" />
                <span>Pristine Clinical Hygiene Protocol</span>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
