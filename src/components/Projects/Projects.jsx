import { motion, AnimatePresence } from "framer-motion";
import { useState, useMemo, useEffect } from "react";
import { HiSearch, HiX, HiChevronLeft, HiChevronRight } from "react-icons/hi";

import ProjectsBackground from "./ProjectsBackground";
import ProjectCard from "./ProjectCard";
import { projects, categories } from "../../data/projects";
import ProjectModal from "../ProjectModal/ProjectModal";

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  // Slider State
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  // Determine items per page based on window size
  useEffect(() => {
    const updateItemsPerPage = () => {
      if (window.innerWidth < 768) {
        setItemsPerPage(1);
      } else if (window.innerWidth < 1280) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(3);
      }
    };

    updateItemsPerPage();
    window.addEventListener("resize", updateItemsPerPage);
    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;

      const matchesSearch =
        searchQuery.trim() === "" ||
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tech.some((t) =>
          t.toLowerCase().includes(searchQuery.toLowerCase())
        );

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage) || 1;

  useEffect(() => {
    setCurrentIndex(0);
  }, [selectedCategory, searchQuery, itemsPerPage]);

  useEffect(() => {
    if (currentIndex >= totalPages && totalPages > 0) {
      setCurrentIndex(totalPages - 1);
    }
  }, [totalPages, currentIndex]);

  useEffect(() => {
    if (totalPages <= 1 || isPaused || isOpen) return;

    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % totalPages);
    }, 3000);

    return () => clearInterval(timer);
  }, [totalPages, isPaused, isOpen]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % totalPages);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const goToSlide = (index) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const visibleProjects = useMemo(() => {
    const start = currentIndex * itemsPerPage;
    return filteredProjects.slice(start, start + itemsPerPage);
  }, [filteredProjects, currentIndex, itemsPerPage]);

  const openModal = (project) => {
    setSelectedProject(project);
    setIsOpen(true);
  };

  const closeModal = () => {
    setSelectedProject(null);
    setIsOpen(false);
  };

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <section
      id="projects"
      className="relative py-24 overflow-hidden text-[#111111]"
      style={{ backgroundColor: "var(--bg-peach)" }}
    >
      {/* Background */}
      <ProjectsBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span
            className="uppercase tracking-[4px] font-semibold text-xs"
            style={{ color: "var(--accent-strong)" }}
          >
            Portfolio
          </span>

          <h2 className="mt-3 text-4xl md:text-5xl xl:text-6xl font-bold text-[#111111]">
            <span className="relative inline-block">
              <span
                className="absolute -left-2.5 top-1 w-9 h-9 md:w-11 md:h-11 rounded-full -z-10"
                style={{ backgroundColor: "var(--accent)" }}
              ></span>
              My
            </span>{" "}
            Recent Projects
          </h2>

          <p className="mt-5 max-w-3xl mx-auto text-[#52525B] leading-relaxed">
            Explore my latest MERN Stack applications, responsive full-stack solutions,
            and interactive user interfaces. Use categories or search to filter projects.
          </p>
        </motion.div>

        {/* Filter Controls Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 bg-white border border-black/8 p-4 md:p-5 rounded-2xl shadow-sm"
        >
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#111111] text-white shadow-sm"
                    : "bg-[#F3F4F6] text-[#374151] hover:bg-[#E5E7EB] hover:text-[#111111]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Real-time Search Box */}
          <div className="relative w-full md:w-72">
            <HiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7280] text-lg" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title or tech..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#F8F8F8] border border-black/10 text-[#111111] placeholder-[#9CA3AF] text-sm focus:outline-none focus:border-[#111111] transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#111111]"
              >
                <HiX />
              </button>
            )}
          </div>
        </motion.div>

        {/* Results Counter & Slider Controls Bar */}
        <div className="flex flex-wrap items-center justify-between text-xs text-[#52525B] mb-6 px-1 gap-4">
          <div className="flex items-center gap-4">
            <span>
              Showing <strong className="text-[#111111]">{filteredProjects.length}</strong> of {projects.length} projects
            </span>
            {(selectedCategory !== "All" || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="font-semibold hover:underline cursor-pointer"
                style={{ color: "var(--accent-strong)" }}
              >
                Reset Filters
              </button>
            )}
          </div>

          {/* Slider Arrow Navigation Controls */}
          {totalPages > 1 && (
            <div className="flex items-center gap-3 ml-auto">
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                aria-label="Previous Slide"
                className={`p-2.5 rounded-xl border transition-all duration-200 flex items-center justify-center ${
                  currentIndex === 0
                    ? "border-black/10 text-black/25 bg-white/50 cursor-not-allowed"
                    : "border-black/10 bg-white text-[#111111] hover:bg-[#111111] hover:text-white cursor-pointer shadow-2xs"
                }`}
              >
                <HiChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-sm font-semibold text-[#111111]">
                {currentIndex + 1} / {totalPages}
              </span>
              <button
                onClick={handleNext}
                disabled={currentIndex >= totalPages - 1}
                aria-label="Next Slide"
                className={`p-2.5 rounded-xl border transition-all duration-200 flex items-center justify-center ${
                  currentIndex >= totalPages - 1
                    ? "border-black/10 text-black/25 bg-white/50 cursor-not-allowed"
                    : "border-black/10 bg-white text-[#111111] hover:bg-[#111111] hover:text-white cursor-pointer shadow-2xs"
                }`}
              >
                <HiChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* Projects Slider Container */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 bg-white/80 rounded-2xl border border-dashed border-black/15">
            <p className="text-[#52525B] text-lg mb-4">No projects match your current search criteria.</p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="px-5 py-2.5 rounded-xl bg-[#111111] text-white font-semibold hover:bg-[#27272A] transition cursor-pointer"
            >
              Clear Search &amp; Filters
            </button>
          </div>
        ) : (
          <div
            className="relative overflow-hidden min-h-[530px]"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
              >
                {visibleProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onClick={() => openModal(project)}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* Slider Pagination Dots */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-10">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  currentIndex === idx
                    ? "w-8 h-3 bg-[#111111]"
                    : "w-3 h-3 bg-black/20 hover:bg-black/40"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isOpen}
        onClose={closeModal}
      />
    </section>
  );
};

export default Projects;
