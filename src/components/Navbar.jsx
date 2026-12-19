import { useEffect, useState } from "react";
import { HiMenuAlt3, HiX, HiTerminal, HiDocumentText } from "react-icons/hi";
import { Link } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";
import ThemeSwitcher from "./ThemeSwitcher/ThemeSwitcher";

const navLinks = [
  { name: "Home", to: "home" },
  { name: "About", to: "about" },
  { name: "Skills", to: "skills" },
  { name: "Experience", to: "experience" },
  { name: "Projects", to: "projects" },
  { name: "Certificates", to: "certificates" },
  { name: "GitHub", to: "github" },
  { name: "Contact", to: "contact" },
];

const Navbar = ({ onOpenTerminal, onOpenResume }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#F8F8F8]/90 backdrop-blur-xl border-b border-black/8 shadow-xs py-1"
          : "bg-transparent py-2"
      }`}
    >
      <div className="max-w-7xl mx-auto h-20 px-6 lg:px-10 flex items-center justify-between">
        {/* Logo */}
        <motion.h1
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="text-3xl font-extrabold cursor-pointer select-none tracking-tight"
        >
          <span className="text-[#111111]">Ankur</span>
          <span style={{ color: "var(--accent)" }}>.</span>
        </motion.h1>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              smooth={true}
              duration={600}
              spy={true}
              offset={-80}
              onSetActive={() => setActive(item.to)}
              className={`
                relative
                cursor-pointer
                px-3.5
                py-2
                rounded-full
                text-sm
                font-medium
                transition-all
                duration-200
                ${
                  active === item.to
                    ? "bg-[#111111] text-white shadow-xs"
                    : "text-[#52525B] hover:text-[#111111] hover:bg-black/5"
                }
              `}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Action Buttons: CLI + Theme + Resume */}
        <div className="hidden lg:flex items-center gap-2.5">
          <ThemeSwitcher />

          <motion.button
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpenTerminal}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white hover:bg-[#EFEFEF] border border-black/10 text-[#111111] transition-colors duration-200 font-mono text-xs font-semibold shadow-xs cursor-pointer"
            title="Open Interactive Developer CLI"
          >
            <HiTerminal className="text-base" style={{ color: "var(--accent-strong)" }} />
            <span>&gt;_ CLI</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpenResume}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111111] hover:bg-[#27272A] text-white transition-colors font-semibold text-xs shadow-sm cursor-pointer"
          >
            <HiDocumentText className="text-base" style={{ color: "var(--accent)" }} />
            <span>Resume</span>
          </motion.button>
        </div>

        {/* Mobile Buttons */}
        <div className="flex items-center gap-3 lg:hidden">
          <ThemeSwitcher />
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-3xl text-[#111111] p-1"
          >
            {menuOpen ? <HiX /> : <HiMenuAlt3 />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Dropdown Menu with AnimatePresence */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden bg-[#F8F8F8]/95 backdrop-blur-xl border-b border-black/10 shadow-lg"
          >
            <div className="flex flex-col items-center gap-2.5 py-6 px-6">
              {navLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  smooth={true}
                  duration={600}
                  spy={true}
                  offset={-80}
                  onSetActive={() => setActive(item.to)}
                  onClick={() => setMenuOpen(false)}
                  className={`
                    px-6
                    py-2
                    rounded-full
                    cursor-pointer
                    text-sm
                    transition-all
                    duration-200
                    ${
                      active === item.to
                        ? "bg-[#111111] text-white font-semibold"
                        : "text-[#52525B] hover:text-[#111111]"
                    }
                  `}
                >
                  {item.name}
                </Link>
              ))}

              <div className="w-full h-px bg-black/10 my-2"></div>

              <div className="flex flex-wrap items-center justify-center gap-3 w-full">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenTerminal();
                  }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-black/10 text-[#111111] font-mono text-xs font-semibold"
                >
                  <HiTerminal className="text-base" style={{ color: "var(--accent-strong)" }} />
                  <span>Open CLI</span>
                </motion.button>

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenResume();
                  }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111111] text-white font-semibold text-xs"
                >
                  <HiDocumentText className="text-base" style={{ color: "var(--accent)" }} />
                  <span>View Resume</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
