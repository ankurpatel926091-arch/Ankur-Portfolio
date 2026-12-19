import { TypeAnimation } from "react-type-animation";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
  FaFilePdf,
} from "react-icons/fa";
import { motion } from "framer-motion";

const HeroContent = ({ onOpenResume }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.14,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="z-20"
    >
      <motion.p
        variants={itemVariants}
        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/10 text-xs font-semibold tracking-wider uppercase text-[#111111] shadow-2xs"
      >
        <span
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: "var(--accent)" }}
        ></span>
        Hello, I&apos;m
      </motion.p>

      <motion.h1
        variants={itemVariants}
        className="mt-6 text-5xl md:text-6xl xl:text-7xl font-black leading-tight tracking-tight text-[#111111]"
      >
        <span>Ankur</span>
        <br />
        <span className="relative inline-block">
          <span
            className="absolute -left-2.5 top-2 w-10 h-10 md:w-12 md:h-12 rounded-full -z-10 opacity-85"
            style={{ backgroundColor: "var(--accent)" }}
          ></span>
          Patel
        </span>
      </motion.h1>

      <motion.div variants={itemVariants} className="mt-5 text-2xl md:text-3xl font-semibold">
        <TypeAnimation
          sequence={[
            "Full Stack MERN Developer",
            2000,
            "React Developer",
            2000,
            "Node.js Developer",
            2000,
            "Frontend Developer",
            2000,
          ]}
          speed={40}
          repeat={Infinity}
          style={{ color: "var(--accent-strong)" }}
        />
      </motion.div>

      <motion.p variants={itemVariants} className="mt-6 max-w-xl text-base md:text-lg text-[#52525B] leading-relaxed">
        Passionate MERN Stack Developer focused on building modern,
        scalable and high-performance web applications with clean UI.
      </motion.p>

      <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 mt-9">
        <motion.button
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
          onClick={onOpenResume}
          className="flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#111111] hover:bg-[#27272A] text-white font-semibold transition-colors shadow-md cursor-pointer text-sm"
        >
          <FaFilePdf className="text-base" style={{ color: "var(--accent)" }} />
          <span>View / Download Resume</span>
        </motion.button>

        <motion.a
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
          href="#contact"
          className="px-7 py-3.5 rounded-xl bg-white border border-black/15 text-[#111111] hover:bg-[#EFEFEF] transition-colors font-semibold text-sm inline-block shadow-2xs"
        >
          Hire Me ↗
        </motion.a>
      </motion.div>

      <motion.div variants={itemVariants} className="flex gap-3.5 mt-9">
        {[
          { icon: <FaGithub />, href: "https://github.com/ankurpatel926091-arch/", title: "GitHub" },
          { icon: <FaLinkedin />, href: "https://www.linkedin.com/in/ankur285/", title: "LinkedIn" },
          { icon: <FaInstagram />, href: "https://www.instagram.com/ankurpatel9146/", title: "Instagram" },
          { icon: <FaEnvelope />, href: "mailto:ankurpatel926091@gmail.com", title: "Email" },
        ].map((item, idx) => (
          <motion.a
            key={idx}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.92 }}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="w-11 h-11 rounded-full bg-white border border-black/10 flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-white shadow-2xs transition-all duration-200"
            title={item.title}
          >
            {item.icon}
          </motion.a>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default HeroContent;
