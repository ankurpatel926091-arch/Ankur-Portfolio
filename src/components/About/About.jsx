import AboutImage from "./AboutImage";
import AboutContent from "./AboutContent";

import FadeLeft from "../Motion/FadeLeft";
import FadeRight from "../Motion/FadeRight";

const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-24 text-[#111111]"
      style={{ backgroundColor: "var(--bg-peach)" }}
    >
      {/* Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}
        <div className="text-center mb-16">
          <span
            className="uppercase tracking-[4px] font-semibold text-xs"
            style={{ color: "var(--accent-strong)" }}
          >
            Get To Know Me
          </span>

          <h2 className="mt-3 text-4xl md:text-5xl xl:text-6xl font-bold text-[#111111]">
            <span className="relative inline-block">
              <span
                className="absolute -left-2.5 top-1 w-9 h-9 md:w-11 md:h-11 rounded-full -z-10"
                style={{ backgroundColor: "var(--accent)" }}
              ></span>
              About
            </span>{" "}
            Me
          </h2>

          <p className="mt-5 text-[#52525B] max-w-2xl mx-auto leading-7">
            I&apos;m a passionate MERN Stack Developer who enjoys building
            modern, responsive and scalable web applications with a
            focus on clean UI, performance and user experience.
          </p>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left */}
          <FadeLeft>
            <AboutImage />
          </FadeLeft>

          {/* Right */}
          <FadeRight delay={0.2}>
            <AboutContent />
          </FadeRight>
        </div>
      </div>
    </section>
  );
};

export default About;
