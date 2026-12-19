import { motion } from "framer-motion";

const TimelineCard = ({
  year,
  current,
  title,
  company,
  description,
}) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className={`relative rounded-2xl border p-7 transition-all duration-300 ${
        current
          ? "border-black/10 bg-white shadow-lg"
          : "border-black/8 bg-[#EFEFEF] hover:bg-white shadow-2xs hover:shadow-lg"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="inline-block text-xs font-semibold text-[#6B7280] tracking-wide">
          {year}
        </span>

        {current && (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#111111] text-white text-[11px] font-semibold">
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ backgroundColor: "var(--accent)" }}
            ></span>
            Currently Working
          </span>
        )}
      </div>

      <p className="mt-2.5 flex items-center gap-2 text-sm font-medium text-[#374151]">
        <span
          className="w-2 h-2 rounded-full shrink-0"
          style={{ backgroundColor: "var(--accent)" }}
        ></span>
        {company}
      </p>

      <h3 className="mt-2 text-2xl font-bold text-[#111111]">
        {title}
      </h3>

      <p className="mt-4 leading-7 text-[#52525B] text-sm md:text-base">
        {description}
      </p>
    </motion.div>
  );
};

export default TimelineCard;
