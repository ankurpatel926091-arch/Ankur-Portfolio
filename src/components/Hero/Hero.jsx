import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";

const Hero = ({ onOpenResume }) => {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[var(--bg-base)] text-[#111111] flex items-center pt-16"
    >
      {/* Background */}
      <HeroBackground />

      {/* Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-10 py-20">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">
          {/* Left Side */}
          <HeroContent onOpenResume={onOpenResume} />

          {/* Right Side */}
          <HeroImage />
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center z-20">
        <span className="text-xs text-[#6B7280] mb-2.5 tracking-widest uppercase font-medium">
          Scroll
        </span>

        <div className="w-6 h-11 rounded-full border-2 border-[#111111]/30 flex justify-center">
          <div
            className="w-1.5 h-2 rounded-full mt-2 animate-bounce"
            style={{ backgroundColor: "var(--accent-strong)" }}
          ></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
