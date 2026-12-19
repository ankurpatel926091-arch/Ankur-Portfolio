import { motion } from "framer-motion";
import { FaExternalLinkAlt } from "react-icons/fa";

const CertificateCard = ({ certificate, onClick }) => {
  return (
    <motion.div
      whileHover={{
        y: -8,
      }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className="group cursor-pointer overflow-hidden rounded-3xl border border-black/8 bg-white hover:border-black/20 shadow-sm hover:shadow-xl transition-all duration-300"
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden bg-[#EFEFEF]">
        <img
          src={certificate.image}
          alt={certificate.title}
          className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-[#111111]">
          {certificate.title}
        </h3>

        <p
          className="mt-2 font-medium text-sm flex items-center gap-2"
          style={{ color: "var(--accent-strong)" }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: "var(--accent)" }}
          ></span>
          {certificate.issuer}
        </p>

        <p className="mt-1 text-xs text-[#6B7280] font-medium">
          {certificate.year}
        </p>

        <a
          href={certificate.link}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#111111] text-white px-5 py-2.5 text-sm font-semibold transition hover:bg-[#27272A]"
        >
          View Certificate
          <FaExternalLinkAlt className="text-xs" style={{ color: "var(--accent)" }} />
        </a>
      </div>
    </motion.div>
  );
};

export default CertificateCard;
