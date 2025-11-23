import React from "react";
import  FadeInSection  from "./FadeSection.jsx";

export const UnibotHighlightsSection = () => {
  const stats = [
    { label: "Pages optimized", value: "210k+" },
    { label: "Average Click Increase", value: "32%" },
    { label: "Teams using Unibot", value: "4.4k+" },
  ];

  return (
    <section>
      <div className="container mx-auto px-4">
        <FadeInSection>
          <div className="flex flex-col items-center text-center md:flex-row md:justify-between md:text-left gap-8">
            <div className="max-w-md">
              <h2 className="text-2xl md:text-3xl font-bold text-[#3A1F47]">
                Unibot grows with your visibility
              </h2>

              <p className="mt-3 text-sm md:text-base text-[#3A1F47]/75">
                See real impact in weeks. Unibot tracks your key pages and
                suggests improvements daily.
              </p>
            </div>

            <div className="grid w-full max-w-xl grid-cols-1 gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-3xl bg-white/80 p-4 text-center shadow-md backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#6B4E72]">
                    {stat.label}
                  </p>

                  <p className="mt-2 text-2xl font-bold text-[#3A1F47]">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};
