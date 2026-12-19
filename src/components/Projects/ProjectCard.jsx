import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const ProjectCard = ({ project, onClick }) => {
  return (
    <motion.div
      whileHover={{
        y: -8,
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      onClick={onClick}
      className="group relative cursor-pointer h-full flex flex-col justify-between rounded-2xl overflow-hidden bg-white border border-black/8 hover:border-black/20 transition-all duration-300 shadow-sm hover:shadow-xl"
    >
      {/* Top Image Container */}
      <div>
        <div className="relative h-56 sm:h-60 overflow-hidden bg-[#EFEFEF]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
          />

          {/* Category Badge */}
          {project.category && (
            <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-lg bg-[#111111]/85 backdrop-blur-sm text-white text-xs font-semibold tracking-wide shadow-sm">
              {project.category}
            </span>
          )}
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-7">
          <h3 className="text-xl font-bold text-[#111111] transition-colors duration-200 line-clamp-1 flex items-center justify-between">
            <span>{project.title}</span>
          </h3>

          <p className="text-[#52525B] text-xs sm:text-sm leading-relaxed mt-3 line-clamp-3 min-h-[60px]">
            {project.description}
          </p>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-2 mt-5">
            {project.tech.map((tech, index) => (
              <span
                key={index}
                className="px-3 py-1 rounded-lg bg-[#F4F4F5] border border-black/5 text-[#111111] text-xs font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons Footer */}
      <div className="p-6 sm:p-7 pt-0">
        <div className="flex gap-3 pt-4 border-t border-black/8">
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex-1 flex justify-center items-center gap-2 py-3 rounded-xl bg-[#111111] text-white hover:bg-[#27272A] transition text-xs sm:text-sm font-semibold shadow-xs"
          >
            <FaExternalLinkAlt className="text-xs" style={{ color: "var(--accent)" }} />
            Live Demo
          </a>

          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex-1 flex justify-center items-center gap-2 py-3 rounded-xl border border-black/15 text-[#111111] hover:bg-[#F4F4F5] transition text-xs sm:text-sm font-semibold"
          >
            <FaGithub className="text-sm" />
            GitHub
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
