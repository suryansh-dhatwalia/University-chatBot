import React from "react";
import  FadeInSection  from "./FadeSection.jsx";

export const OurStorySection = () => {
  const milestones = [
    {
      year: "2021",
      title: "Unibot was born",
      text: "Created from frustration with cluttered SEO tools. We wanted something clean and human.",
    },
    {
      year: "2022",
      title: "AI-first foundation",
      text: "We built everything around AI — clarity, automation, and real improvements.",
    },
    {
      year: "2024",
      title: "Loved by thousands",
      text: "Unibot now powers ranking growth for creators, startups, and established teams.",
    },
  ];

  return (
    <section className="relative py-20 mb-50">
      <div className="container mx-auto px-4 relative z-10">
        <FadeInSection>
          <div className="text-center mb-12">
            <div className="inline-flex items-center rounded-full bg-[#3A1F47] px-4 py-1 text-[32px] font-semibold text-white shadow-sm">
              Our Story
            </div>

            <h2 className="mt-4 text-3xl md:text-4xl font-bold text-[#3A1F47]">
              How Unibot came to life
            </h2>

            <p className="mt-3 max-w-2xl mx-auto text-sm md:text-base text-[#3A1F47]/70">
              A small team with a big mission: calm, friendly, powerful SEO.
            </p>
          </div>
        </FadeInSection>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical timeline line */}
          <div className="pointer-events-none absolute left-4 top-0 h-full w-px bg-gradient-to-b from-[#FFCBDD] via-[#D8C6FF] to-[#3A1F47]/20 md:left-1/2" />

          <div className="space-y-10">
            {milestones.map((item, index) => {
              const isLeft = index % 2 === 0;

              return (
                <FadeInSection key={item.year} delay={`${150 + index * 90}ms`}>
                  <div
                    className={`relative flex flex-col gap-4 md:flex-row ${
                      isLeft ? "md:justify-start" : "md:justify-end"
                    }`}
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-2 h-3 w-3 rounded-full bg-[#FF89B5] shadow-lg" />

                    <div
                      className={`md:w-1/2 ${
                        isLeft ? "md:pr-10 md:text-right" : "md:pl-10"
                      }`}
                    >
                      <div className="inline-flex items-center rounded-full bg-white/80 px-3 py-1 text-[11px] font-semibold text-[#6B4E72] shadow-sm">
                        {item.year}
                      </div>

                      <div className="mt-3 rounded-3xl bg-white/80 p-5 shadow-md backdrop-blur-sm">
                        <h3 className="text-lg font-semibold text-[#3A1F47]">
                          {item.title}
                        </h3>

                        <p className="mt-2 text-sm text-[#3A1F47]/75">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  </div>
                </FadeInSection>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
