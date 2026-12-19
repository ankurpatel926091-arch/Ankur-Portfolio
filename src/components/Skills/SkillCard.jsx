import { motion } from "framer-motion";

const SkillCard = ({ icon, title, level }) => {
  return (
    <motion.div
      whileHover={{
        y: -4,
      }}
      transition={{ duration: 0.25 }}
      className="rounded-2xl bg-[#F8F8F8] hover:bg-white border border-black/8 p-6 shadow-2xs hover:shadow-md transition-all duration-200"
    >
      <div className="flex items-center gap-4 mb-4">
        <div
          className="text-3xl p-2.5 rounded-xl bg-white border border-black/8 shadow-2xs"
          style={{ color: "var(--accent-strong)" }}
        >
          {icon}
        </div>

        <div className="flex-1">
          <h3 className="text-lg font-semibold text-[#111111]">
            {title}
          </h3>

          <p className="text-xs font-medium text-[#6B7280]">
            {level}%
          </p>
        </div>
      </div>

      <div className="w-full h-2.5 rounded-full bg-[#E5E7EB] overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          transition={{
            duration: 0.9,
          }}
          viewport={{ once: true }}
          className="h-full rounded-full"
          style={{
            background: "linear-gradient(to right, #111111, var(--accent))",
          }}
        />
      </div>
    </motion.div>
  );
};

export default SkillCard;
