import { useState, useEffect } from "react";
import { HiColorSwatch } from "react-icons/hi";

const themes = [
  {
    id: "amber",
    name: "Warm Peach",
    color: "#F5A623",
    peach: "#FFE8D4",
    accent: "#F5A623",
    accentStrong: "#D97706",
    accentSoft: "rgba(245, 166, 35, 0.16)",
  },
  {
    id: "coral",
    name: "Soft Coral",
    color: "#F97316",
    peach: "#FFEDE0",
    accent: "#F97316",
    accentStrong: "#EA580C",
    accentSoft: "rgba(249, 115, 22, 0.14)",
  },
  {
    id: "sage",
    name: "Mint Sage",
    color: "#10B981",
    peach: "#E6F7F0",
    accent: "#10B981",
    accentStrong: "#059669",
    accentSoft: "rgba(16, 185, 129, 0.14)",
  },
  {
    id: "cobalt",
    name: "Crisp Cobalt",
    color: "#3B82F6",
    peach: "#E8F0FE",
    accent: "#3B82F6",
    accentStrong: "#2563EB",
    accentSoft: "rgba(59, 130, 246, 0.14)",
  },
];

const ThemeSwitcher = () => {
  const [open, setOpen] = useState(false);
  const [activeTheme, setActiveTheme] = useState("amber");

  const applyTheme = (themeId) => {
    const selected = themes.find((t) => t.id === themeId) || themes[0];
    setActiveTheme(selected.id);
    localStorage.setItem("portfolio_theme", selected.id);

    const root = document.documentElement.style;
    root.setProperty("--bg-peach", selected.peach);
    root.setProperty("--accent", selected.accent);
    root.setProperty("--accent-strong", selected.accentStrong);
    root.setProperty("--accent-soft", selected.accentSoft);
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem("portfolio_theme") || "amber";
    applyTheme(savedTheme);
  }, []);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="p-2.5 rounded-xl bg-white hover:bg-[#EFEFEF] border border-black/10 text-[#111111] transition-all flex items-center justify-center cursor-pointer shadow-xs"
        title="Customize Accent Theme"
      >
        <HiColorSwatch className="text-xl" style={{ color: "var(--accent-strong)" }} />
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-48 bg-white border border-black/10 rounded-xl shadow-xl p-3 z-50">
          <p className="text-xs font-semibold text-[#6B7280] mb-2 px-1">Accent Theme</p>
          <div className="space-y-1.5">
            {themes.map((theme) => (
              <button
                key={theme.id}
                onClick={() => {
                  applyTheme(theme.id);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition cursor-pointer ${
                  activeTheme === theme.id
                    ? "bg-[#111111] text-white font-semibold"
                    : "text-[#374151] hover:bg-[#F3F4F6]"
                }`}
              >
                <span>{theme.name}</span>
                <span
                  className="w-3.5 h-3.5 rounded-full border border-black/10"
                  style={{ backgroundColor: theme.color }}
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ThemeSwitcher;
