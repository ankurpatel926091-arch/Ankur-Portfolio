import { HiTerminal } from "react-icons/hi";

const TerminalButton = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      title="Open Interactive Developer CLI"
      className="fixed bottom-6 left-6 z-40 group flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#111111] border border-white/15 text-white shadow-lg hover:bg-[#27272A] transition-all duration-200 hover:scale-105 active:scale-95 font-mono text-xs sm:text-sm font-bold cursor-pointer"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span
          className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping"
          style={{ backgroundColor: "var(--accent)" }}
        ></span>
        <span
          className="relative inline-flex h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: "var(--accent)" }}
        ></span>
      </span>

      <HiTerminal
        className="text-lg group-hover:rotate-12 transition-transform duration-300"
        style={{ color: "var(--accent)" }}
      />

      <span className="hidden sm:inline tracking-wider">&gt;_ CLI</span>
    </button>
  );
};

export default TerminalButton;
