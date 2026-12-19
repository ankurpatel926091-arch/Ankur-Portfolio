const SkillsBackground = () => {
  return (
    <>
      <div
        className="absolute -top-40 -right-40 w-[450px] h-[450px] rounded-full blur-[140px] opacity-40 pointer-events-none"
        style={{ backgroundColor: "var(--bg-peach)" }}
      ></div>

      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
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

export default SkillsBackground;
