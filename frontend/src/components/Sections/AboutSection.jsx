import React from "react";
import FadeInSection from "./FadeSection.jsx";

export const AboutSection = () => {
  return (
    <section className="relative min-h-screen flex items-center py-28">
      <div className="container mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-20 items-center">

          {/* LEFT IMAGE */}
          <FadeInSection>
            <img
              src="./Aboutus.jpg" 
              alt="About Us"
              className="w-full rounded-3xl shadow-2xl object-cover"
            />
          </FadeInSection>

          {/* RIGHT CONTENT */}
          <FadeInSection delay="120ms">
            <div className="space-y-8">

              {/* TAG */}
              <div className="inline-flex items-center rounded-full bg-[#F7ECFF] px-4 py-1 text-[32px] font-semibold text-[#6B4E72] shadow-sm">
                <span className="mr-2 h-2 w-2 rounded-full bg-[#FF89B5]" />
                About Us
              </div>

              {/* LARGE HEADING */}
              <h2 className="text-5xl md:text-7xl font-extrabold text-[#3A1F47] leading-tight">
                We Always Make <br /> The Best
              </h2>

              {/* DESCRIPTION */}
              <p className="text-lg md:text-xl text-[#3A1F47]/75 leading-relaxed max-w-xl">
                We combine advanced AI technology with a clean and friendly pastel
                interface — helping you improve your SEO performance without the stress
                of complex dashboards. Everything we build is designed for clarity and
                simplicity, crafted for creators, marketers, and growing teams.
              </p>

              {/* OPTIONAL BUTTON */}
              <button className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FFCBDD] via-[#F5D9FF] to-[#D6C4FF] px-10 py-4 text-base font-semibold text-[#3A1F47] shadow-lg transition-transform hover:-translate-y-1 hover:shadow-xl">
                <span className="absolute inset-[2px] rounded-full bg-white/80 group-hover:bg-white transition" />
                <span className="relative">Contact Us</span>
                <span className="relative text-xs transition-transform group-hover:translate-x-1">
                  →
                </span>
              </button>

            </div>
          </FadeInSection>

        </div>
      </div>
    </section>
  );
};