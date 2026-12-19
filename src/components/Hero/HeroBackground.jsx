const HeroBackground = () => {
  return (
    <>
      {/* Subtle Warm Peach Wash Top-Right */}
      <div
        className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full blur-[130px] opacity-75 pointer-events-none"
        style={{ backgroundColor: "var(--bg-peach)" }}
      ></div>

      {/* Soft Warm Accent Bottom-Left */}
      <div
        className="absolute -bottom-32 -left-32 w-[450px] h-[450px] rounded-full blur-[140px] opacity-55 pointer-events-none"
        style={{ backgroundColor: "var(--bg-peach)" }}
      ></div>

      {/* Subtle Editorial Grid */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, #111111 1px, transparent 1px),
            linear-gradient(to bottom, #111111 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />
    </>
  );
};

export default HeroBackground;
