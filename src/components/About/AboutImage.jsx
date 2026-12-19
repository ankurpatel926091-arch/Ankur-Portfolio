import { motion } from "framer-motion";
import ankurCutout from "../../assets/ankur-cutout.png";

const AboutImage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -60 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="relative flex justify-center py-4"
    >
      <div className="relative w-[300px] h-[360px] md:w-[370px] md:h-[430px]">
        {/* Offset Editorial Accent Frame */}
        <div
          className="absolute inset-0 rounded-t-full rounded-b-3xl translate-x-3.5 translate-y-3.5 opacity-85"
          style={{ backgroundColor: "var(--accent)" }}
        />

        {/* Arch Portrait Stage */}
        <div className="relative w-full h-full rounded-t-full rounded-b-3xl overflow-hidden border-4 border-white bg-[#F8F8F8] shadow-[0_22px_55px_rgba(17,17,17,0.14)] flex items-end justify-center">
          {/* Soft warm backdrop gradient inside arch */}
          <div
            className="absolute inset-0 opacity-75 pointer-events-none"
            style={{
              background: "linear-gradient(180deg, #FFFFFF 0%, #F4F4F5 65%, var(--bg-peach) 100%)",
            }}
          />

          {/* Subtle dot texture */}
          <div
            className="absolute inset-0 opacity-[0.14] pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(#111111 1px, transparent 1px)",
              backgroundSize: "16px 16px",
            }}
          />

          {/* Transparent PNG Cutout */}
          <img
            src={ankurCutout}
            alt="Ankur Patel"
            className="relative z-10 w-[90%] h-[92%] object-contain object-bottom drop-shadow-[0_18px_28px_rgba(17,17,17,0.22)] transition duration-500 hover:scale-[1.03]"
          />
        </div>

        {/* Floating Experience Card */}
        <motion.div
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
          className="absolute -bottom-5 -right-3 sm:-right-6 z-20 bg-[#111111] text-white rounded-2xl px-6 py-4 shadow-xl border border-white/10"
        >
          <h3 className="text-2xl font-bold" style={{ color: "var(--accent)" }}>
            1+
          </h3>

          <p className="text-gray-300 text-xs font-medium">
            Years Learning MERN
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default AboutImage;
