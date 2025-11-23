import { useNavigate } from "react-router-dom";

const HeroContent = () => {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-4 pt-40 min-h-screen relative z-10 grid md:grid-cols-2 gap-10 items-center mb-40">

      {/* LEFT SIDE — CONTENT */}
      <div className="flex flex-col items-start text-left">

        {/* NEW Heading */}
        <h2 className="text-xl md:text-2xl font-semibold text-[#3A1F47] mb-6">
          Welcome to Your AI-Powered SEO Companion
        </h2>

        {/* Pastel Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#E7D6FF] bg-[#E7D6FF]/30 px-4 py-1 text-xs text-[#3A1F47]">
          <span className="rounded-full bg-[#FFCBDD] px-2 py-0.5 text-[10px] font-semibold">
            NEW
          </span>
          <span>Latest integration just arrived</span>
        </div>

        {/* Main Heading */}
        <h1 className="max-w-4xl text-5xl md:text-7xl font-bold leading-tight mb-6 text-[#3A1F47]">
          Enhance Your Rankings Using
        </h1>

        {/* Subheadline */}
        <p className="max-w-3xl text-4xl md:text-6xl font-extrabold text-[#6B4E72] mb-6">
          Artificial Intelligence
        </p>

        {/* Description */}
        <p className="max-w-2xl text-lg text-[#3A1F47]/70 mb-10">
          Elevate your site's visibility effortlessly with AI tools designed for simplicity & precision.
        </p>

        {/* CTA */}
        <button
          className="bg-[#FFCBDD] text-[#3A1F47] px-10 py-3 rounded-full font-bold shadow hover:bg-[#FFB7D5] transition"
          onClick={() => navigate("/signup")}
        >
          Try Now
        </button>

      </div>

      {/* RIGHT SIDE — IMAGE */}
      <div className="flex justify-center items-center w-full md:h-[600px]">
  <img
    src="./image.png"
    alt="Hero"
    className="max-w-full object-contain h-[600px]"
  />
</div>

    </div>
  );
};

export default HeroContent;