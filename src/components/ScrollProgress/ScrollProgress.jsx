import { motion, useScroll, useSpring } from "framer-motion";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{
        scaleX,
        background: "linear-gradient(to right, #111111, var(--accent-strong), var(--accent))",
      }}
      className="fixed top-0 left-0 right-0 h-1 origin-left z-[9999]"
    />
  );
};

export default ScrollProgress;
