import { motion } from "framer-motion";
import StatsCard from "./StatsCard";

const AboutContent = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="space-y-8"
    >
      {/* Heading */}
      <div>
        <span
          className="uppercase tracking-[4px] font-semibold text-xs"
          style={{ color: "var(--accent-strong)" }}
        >
          About Me
        </span>

        <h2 className="mt-3 text-3xl md:text-5xl font-bold text-[#111111]">
          Passionate{" "}
          <span style={{ color: "var(--accent-strong)" }}>
            MERN Stack
          </span>{" "}
          Developer
        </h2>
      </div>

      {/* Description */}
      <p className="text-[#52525B] leading-8 text-base md:text-lg">
        Hi, I&apos;m <span className="text-[#111111] font-semibold">Ankur Patel</span>,
        a passionate Full Stack MERN Developer from Lucknow.
        I love building modern, responsive and scalable web applications
        using React, Node.js, Express and MongoDB.
        My focus is to create clean UI, smooth user experience and
        production-ready applications.
      </p>

      {/* Information */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-black/8 bg-white p-5 shadow-xs">
          <h3 className="text-[#111111] font-semibold mb-1.5 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "var(--accent)" }}></span>
            Education
          </h3>
          <p className="text-[#111111] font-medium text-sm">B.Tech (Computer Science)</p>
          <p className="text-[#6B7280] text-xs mt-1">BSSITM, Lucknow</p>
        </div>

        <div className="rounded-2xl border border-black/8 bg-white p-5 shadow-xs">
          <h3 className="text-[#111111] font-semibold mb-1.5 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "var(--accent)" }}></span>
            Current Role
          </h3>
          <p className="text-[#111111] font-medium text-sm">MERN Stack Developer</p>
          <p className="text-[#6B7280] text-xs mt-1">Code Crafter Web Solution</p>
        </div>

        <div className="rounded-2xl border border-black/8 bg-white p-5 shadow-xs">
          <h3 className="text-[#111111] font-semibold mb-1.5 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "var(--accent)" }}></span>
            Location
          </h3>
          <p className="text-[#111111] font-medium text-sm">Lucknow, Uttar Pradesh</p>
        </div>

        <div className="rounded-2xl border border-black/8 bg-white p-5 shadow-xs">
          <h3 className="text-[#111111] font-semibold mb-1.5 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "var(--accent)" }}></span>
            Available For
          </h3>
          <p className="text-[#111111] font-medium text-sm">Full Time • Internship • Freelance</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard number="10+" title="Projects" />
        <StatsCard number="1+" title="Experience" />
        <StatsCard number="15+" title="Technologies" />
        <StatsCard number="100%" title="Responsive" />
      </div>
    </motion.div>
  );
};

export default AboutContent;
