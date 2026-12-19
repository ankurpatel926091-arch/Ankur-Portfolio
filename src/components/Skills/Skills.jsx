import { motion } from "framer-motion";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiMongodb } from "react-icons/si";
import { skills } from "./skillsData";
import SkillsBackground from "./SkillsBackground";
import SkillCategory from "./SkillCategory";

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative py-24 overflow-hidden bg-white text-[#111111]"
    >
      {/* Background */}
      <SkillsBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span
            className="uppercase tracking-[4px] font-semibold text-xs"
            style={{ color: "var(--accent-strong)" }}
          >
            What I Know
          </span>

          <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold mt-3 text-[#111111]">
            My{" "}
            <span className="relative inline-block">
              <span
                className="absolute -left-2.5 top-1 w-9 h-9 md:w-11 md:h-11 rounded-full -z-10"
                style={{ backgroundColor: "var(--accent)" }}
              ></span>
              Skills
            </span>
          </h2>

          <p className="text-[#52525B] max-w-3xl mx-auto mt-5 leading-7">
            I enjoy learning modern technologies and building scalable,
            responsive and user-friendly applications using the MERN Stack.
          </p>
        </motion.div>

        {/* Floating Icons */}
        <div className="hidden lg:block">
          <FaReact
            className="absolute left-0 top-36 text-[#111111] opacity-[0.04] animate-spin"
            size={90}
          />
          <FaNodeJs
            className="absolute right-10 top-96 text-[#111111] opacity-[0.04]"
            size={90}
          />
          <SiMongodb
            className="absolute left-20 bottom-24 text-[#111111] opacity-[0.04]"
            size={90}
          />
        </div>

        {/* Categories */}
        <div className="space-y-14">
          {skills.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
            >
              <SkillCategory
                title={category.title}
                skills={category.skills}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
