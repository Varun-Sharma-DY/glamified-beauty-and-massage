import React from "react";
import { Instagram, Facebook, MessageCircle, MapPin, Phone, Award } from "lucide-react";
import Logo from "./Logo";
import { SALON_INFO } from "../data";

export default function Footer() {
  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="luxury-footer" className="bg-[#FCFAF8] pt-20 pb-10 border-t border-[#F6E6E8] text-[#333333]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="footer-inner-layout">
        
        {/* Main Columns row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16" id="footer-cols">
          
          {/* Col 1: Brand details */}
          <div className="lg:col-span-4 space-y-6 text-left" id="footer-brand-col">
            <Logo showText={true} />
            <p className="font-sans text-xs text-gray-500 font-light leading-relaxed max-w-sm select-none">
              Luxury Beauty, Advanced Nails & Holistic Body Treatments delivered by therapist Georgia at a fully private, clinical-grade premium studio in Norwich.
            </p>
            
            {/* Minimal Gold badge */}
            <div className="inline-flex items-center gap-2 p-2 px-3 rounded-lg bg-white border border-[#E8C7CC] text-xs font-sans text-gray-500" id="footer-awards-box">
              <Award className="w-4 h-4 text-[#D9C5A1]" />
              <span>UK Hair & Beauty Awards Finalist 2022</span>
            </div>
          </div>

          {/* Col 2: Services Quick list */}
          <div className="lg:col-span-3 text-left" id="footer-services-col">
            <h4 className="font-serif text-sm uppercase tracking-widest text-[#333333] font-semibold mb-6">
              Our Services
            </h4>
            <ul className="space-y-3 font-sans text-xs text-gray-500 font-light" id="footer-services-list">
              <li><a href="#services" onClick={(e) => { e.preventDefault(); handleScrollTo("#services"); }} className="hover:text-[#D9C5A1] transition-colors">Strength Builder Gel (BIAB)</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); handleScrollTo("#services"); }} className="hover:text-[#D9C5A1] transition-colors">Bespoke Hand-painted Nail Art</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); handleScrollTo("#services"); }} className="hover:text-[#D9C5A1] transition-colors">Lash Lifts & Custom Definition</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); handleScrollTo("#services"); }} className="hover:text-[#D9C5A1] transition-colors">Brow Lamination Sculpting</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); handleScrollTo("#services"); }} className="hover:text-[#D9C5A1] transition-colors">Swedish & Tension Body Massage</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); handleScrollTo("#services"); }} className="hover:text-[#D9C5A1] transition-colors">Botanical Steam Facials</a></li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="lg:col-span-2 text-left" id="footer-nav-col">
            <h4 className="font-serif text-sm uppercase tracking-widest text-[#333333] font-semibold mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3 font-sans text-xs text-gray-500 font-light" id="footer-nav-list">
              <li><a href="#home" onClick={(e) => { e.preventDefault(); handleScrollTo("#home"); }} className="hover:text-[#D9C5A1] transition-colors">Top</a></li>
              <li><a href="#about" onClick={(e) => { e.preventDefault(); handleScrollTo("#about"); }} className="hover:text-[#D9C5A1] transition-colors">About Georgia</a></li>
              <li><a href="#why-choose-us" onClick={(e) => { e.preventDefault(); handleScrollTo("#why-choose-us"); }} className="hover:text-[#D9C5A1] transition-colors">Salon Values</a></li>
              <li><a href="#portfolio" onClick={(e) => { e.preventDefault(); handleScrollTo("#portfolio"); }} className="hover:text-[#D9C5A1] transition-colors">Portfolio</a></li>
              <li><a href="#testimonials" onClick={(e) => { e.preventDefault(); handleScrollTo("#testimonials"); }} className="hover:text-[#D9C5A1] transition-colors">Reviews</a></li>
              <li><a href="#contact" onClick={(e) => { e.preventDefault(); handleScrollTo("#contact"); }} className="hover:text-[#D9C5A1] transition-colors">Directions</a></li>
            </ul>
          </div>

          {/* Col 4: Quick Contact Details */}
          <div className="lg:col-span-3 text-left space-y-4" id="footer-contact-col">
            <h4 className="font-serif text-sm uppercase tracking-widest text-[#333333] font-semibold mb-6">
              Salon Studio
            </h4>
            
            <div className="space-y-3 font-sans text-xs text-gray-500 font-light" id="footer-contact-info">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D9C5A1] shrink-0" />
                <span>10 Millers Lane, Norwich, NR3 3LU</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D9C5A1] shrink-0" />
                <a href={`tel:${SALON_INFO.phone}`} className="hover:underline">{SALON_INFO.phone}</a>
              </div>
            </div>

            {/* Micro social row */}
            <div className="flex items-center space-x-3 pt-3" id="footer-social-row">
              <a
                href={SALON_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full flex items-center justify-center bg-white border border-[#F6E6E8] text-gray-500 hover:text-[#E8C7CC] hover:border-[#E8C7CC] transition-all"
                aria-label="Instagram Page"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a
                href={SALON_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full flex items-center justify-center bg-white border border-[#F6E6E8] text-gray-500 hover:text-[#E8C7CC] hover:border-[#E8C7CC] transition-all"
                aria-label="Facebook Page"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a
                href={`https://wa.me/${SALON_INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full flex items-center justify-center bg-white border border-[#F6E6E8] text-gray-500 hover:text-[#E8C7CC] hover:border-[#E8C7CC] transition-all"
                aria-label="WhatsApp Enquiries"
              >
                <MessageCircle className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom credits & disclaimer */}
        <div className="pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-sans text-gray-400 select-none" id="footer-copyright-row">
          <span>
            © {currentYear} Glamified Beauty & Massage. All rights reserved. Registered in United Kingdom.
          </span>
          <span className="font-serif italic text-xs tracking-wider text-[#333333]/65">
            Luxury Beauty & Nail Treatments in Norwich
          </span>
        </div>

      </div>
    </footer>
  );
}
