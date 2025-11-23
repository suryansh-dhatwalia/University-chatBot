import React from "react";
import  FadeInSection  from "./FadeSection.jsx";

export const PastelFooter = () => {
  return (
    <footer className="bg-[#201125] text-white pt-14 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid gap-10 md:grid-cols-[2fr,1fr,1fr]">
          <FadeInSection>
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#FFCBDD]">
                Unibot
              </div>

              <h3 className="mt-4 text-2xl font-bold text-white">
                Calm, clever SEO assistance.
              </h3>

              <p className="mt-3 text-sm text-white/70 max-w-md">
                Unibot suggests improvements, automates routine SEO, and gives
                your site a clear upward path.
              </p>
            </div>
          </FadeInSection>

          <FadeInSection delay="80ms">
            <div>
              <h4 className="text-sm font-semibold text-white">Product</h4>
              <ul className="mt-3 space-y-2 text-sm text-white/70">
                <li>Features</li>
                <li>Pricing</li>
                <li>Integrations</li>
                <li>Changelog</li>
              </ul>
            </div>
          </FadeInSection>

          <FadeInSection delay="140ms">
            <div>
              <h4 className="text-sm font-semibold text-white">Stay Updated</h4>

              <p className="mt-3 text-xs text-white/70">
                Join our newsletter for new releases & AI features.
              </p>

              <form className="mt-4 flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#FFCBDD]"
                />

                <button
                  type="submit"
                  className="rounded-full bg-[#FFCBDD] px-5 py-2 text-xs font-semibold text-[#3A1F47] shadow-md transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </FadeInSection>
        </div>

        <div className="mt-10 border-t border-white/10 pt-4 flex flex-col items-center justify-between gap-3 text-[11px] text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Unibot. All rights reserved.</p>

          <div className="flex items-center gap-4">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Support</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
