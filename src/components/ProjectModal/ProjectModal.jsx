import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaTimes } from "react-icons/fa";

const ProjectModal = ({ project, isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[9999] bg-black/55 backdrop-blur-sm flex items-center justify-center p-6"
        >
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
              y: 30,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.9,
            }}
            transition={{
              duration: 0.3,
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-3xl bg-white border border-black/10 overflow-hidden shadow-2xl text-[#111111]"
          >
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/90 hover:bg-[#111111] text-[#111111] hover:text-white border border-black/10 transition flex items-center justify-center shadow-md cursor-pointer z-10"
            >
              <FaTimes />
            </button>

            {/* Image */}
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-72 object-cover bg-[#EFEFEF]"
            />

            <div className="p-8">
              <h2 className="text-3xl md:text-4xl font-bold text-[#111111]">
                {project.title}
              </h2>

              <p className="mt-4 text-[#52525B] leading-8">
                {project.description}
              </p>

              {/* Tech */}
              <div className="flex flex-wrap gap-2.5 mt-6">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="px-4 py-1.5 rounded-full bg-[#F4F4F5] border border-black/5 text-[#111111] text-sm font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4 mt-8">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#111111] text-white hover:bg-[#27272A] transition font-semibold text-sm"
                >
                  <FaGithub />
                  GitHub
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-6 py-3 rounded-xl border border-black/15 text-[#111111] hover:bg-[#F4F4F5] transition font-semibold text-sm"
                >
                  <FaExternalLinkAlt />
                  Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
