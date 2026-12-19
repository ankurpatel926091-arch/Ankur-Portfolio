import ankurCutout from "../../assets/ankur-cutout.png";
import { motion } from "framer-motion";

import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiMongodb, SiJavascript, SiTailwindcss } from "react-icons/si";

const HeroImage = () => {
  const floatVariants = (delay = 0, duration = 3) => ({
    animate: {
      y: [0, -10, 0],
      transition: {
        duration,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut",
        delay,
      },
    },
  });

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.15 }}
      className="relative flex justify-center items-center py-6"
    >
      {/* Decorative Amber Offset Accent Circle */}
      <div
        className="absolute w-[310px] h-[310px] md:w-[410px] md:h-[410px] rounded-full translate-x-4 translate-y-4 opacity-45"
        style={{ backgroundColor: "var(--accent)" }}
      />

      {/* Subtle Orbit Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute w-[360px] h-[360px] md:w-[470px] md:h-[470px] rounded-full border border-black/10 border-dashed"
      />

      {/* Floating Tech Icons */}
      <motion.div
        variants={floatVariants(0, 3.5)}
        animate="animate"
        className="absolute top-2 left-6 md:left-4 z-30"
      >
        <div className="w-13 h-13 md:w-14 md:h-14 rounded-2xl bg-white border border-black/8 flex items-center justify-center shadow-md">
          <FaReact className="text-sky-500 text-2xl md:text-3xl" />
        </div>
      </motion.div>

      <motion.div
        variants={floatVariants(0.8, 3.2)}
        animate="animate"
        className="absolute top-14 right-2 md:right-0 z-30"
      >
        <div className="w-13 h-13 md:w-14 md:h-14 rounded-2xl bg-white border border-black/8 flex items-center justify-center shadow-md">
          <FaNodeJs className="text-green-600 text-2xl md:text-3xl" />
        </div>
      </motion.div>

      <motion.div
        variants={floatVariants(1.2, 4)}
        animate="animate"
        className="absolute bottom-20 -left-2 md:-left-4 z-30"
      >
        <div className="w-13 h-13 md:w-14 md:h-14 rounded-2xl bg-white border border-black/8 flex items-center justify-center shadow-md">
          <SiMongodb className="text-green-600 text-2xl md:text-3xl" />
        </div>
      </motion.div>

      <motion.div
        variants={floatVariants(0.5, 3.8)}
        animate="animate"
        className="absolute bottom-12 right-0 z-30"
      >
        <div className="w-13 h-13 md:w-14 md:h-14 rounded-2xl bg-white border border-black/8 flex items-center justify-center shadow-md">
          <SiJavascript className="text-amber-500 text-2xl md:text-3xl" />
        </div>
      </motion.div>

      <motion.div
        variants={floatVariants(1.5, 3.4)}
        animate="animate"
        className="absolute -bottom-4 left-1/2 -translate-x-1/2 z-30"
      >
        <div className="w-13 h-13 md:w-14 md:h-14 rounded-2xl bg-white border border-black/8 flex items-center justify-center shadow-md">
          <SiTailwindcss className="text-sky-500 text-2xl md:text-3xl" />
        </div>
      </motion.div>

      {/* Main Circular Portrait Stage with Transparent PNG Cutout */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.35 }}
        className="relative z-20"
      >
        <div
          className="relative w-[300px] h-[300px] md:w-[410px] md:h-[410px] rounded-full overflow-hidden border-[6px] border-white shadow-[0_24px_60px_rgba(17,17,17,0.14)] flex items-end justify-center"
          style={{
            background: "radial-gradient(circle at 50% 35%, #FFFFFF 0%, var(--bg-peach) 100%)",
          }}
        >
          {/* Subtle inner architectural dot pattern */}
          <div
            className="absolute inset-0 opacity-[0.18] pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(#111111 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          />

          <img
            src={ankurCutout}
            alt="Ankur Patel"
            className="relative z-10 w-[88%] h-[94%] object-contain object-bottom drop-shadow-[0_14px_24px_rgba(17,17,17,0.22)] transition duration-500 hover:scale-[1.03]"
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default HeroImage;
