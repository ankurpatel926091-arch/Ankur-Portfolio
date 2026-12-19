import { motion } from "framer-motion";
import ExperienceBackground from "./ExperienceBackground";
import Timeline from "./Timeline";

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[var(--bg-base)] py-24 text-[#111111]"
    >
      {/* Background */}
      <ExperienceBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span
            className="uppercase tracking-[4px] font-semibold text-xs"
            style={{ color: "var(--accent-strong)" }}
          >
            My Journey
          </span>

          <h2 className="mt-3 text-4xl md:text-5xl xl:text-6xl font-bold text-[#111111]">
            Work{" "}
            <span className="relative inline-block">
              <span
                className="absolute -left-2.5 top-1 w-9 h-9 md:w-11 md:h-11 rounded-full -z-10"
                style={{ backgroundColor: "var(--accent)" }}
              ></span>
              Experience
            </span>
          </h2>

          <p className="mt-5 max-w-3xl mx-auto text-[#52525B] leading-7">
            My journey as a MERN Stack Developer through internships,
            freelance work and real-world full-stack projects.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          <Timeline />
        </div>
      </div>
    </section>
  );
};

export default Experience;
