const CertificatesBackground = () => {
  return (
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
  );
};

export default CertificatesBackground;
