import { AnimatePresence, motion } from "framer-motion";
import { FaTimes } from "react-icons/fa";

const CertificateModal = ({ certificate, isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && certificate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/55 backdrop-blur-sm p-6"
        >
          <motion.div
            initial={{
              scale: 0.9,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            exit={{
              scale: 0.9,
              opacity: 0,
            }}
            transition={{
              duration: 0.3,
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full rounded-3xl overflow-hidden bg-white border border-black/10 shadow-2xl text-[#111111]"
          >
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-[#111111] text-[#111111] hover:text-white border border-black/10 transition flex items-center justify-center shadow-md cursor-pointer"
            >
              <FaTimes />
            </button>

            {/* Image */}
            <img
              src={certificate.image}
              alt={certificate.title}
              className="w-full object-cover max-h-[75vh] bg-[#EFEFEF]"
            />

            {/* Content */}
            <div className="p-8">
              <h2 className="text-3xl font-bold text-[#111111]">
                {certificate.title}
              </h2>

              <p className="mt-3 text-[#52525B] leading-8">
                {certificate.description}
              </p>

              <div className="mt-6">
                <a
                  href={certificate.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex px-6 py-3 rounded-xl bg-[#111111] text-white hover:bg-[#27272A] transition font-semibold text-sm"
                >
                  View Certificate
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CertificateModal;
