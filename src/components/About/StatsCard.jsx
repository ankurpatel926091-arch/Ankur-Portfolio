import { motion } from "framer-motion";

const StatsCard = ({ number, title }) => {
  return (
    <motion.div
      whileHover={{
        y: -5,
      }}
      transition={{ duration: 0.25 }}
      className="rounded-2xl border border-black/8 bg-white p-5 text-center shadow-xs"
    >
      <h2 className="text-3xl font-bold text-[#111111]">
        {number}
      </h2>

      <p className="mt-1.5 text-xs font-medium text-[#52525B]">
        {title}
      </p>
    </motion.div>
  );
};

export default StatsCard;
