import { useEffect, useRef } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";

export default function RoundImage({ src1, src2, alt, strength, parallax, darkMode }) {
  const containerRef = useRef(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useTransform(mouseY, [0, 1], [15, -15]);
  const rotateY = useTransform(mouseX, [0, 1], [-15, 15]);
  const backX = useTransform(mouseX, [0, 1], [strength, -strength]);
  const backY = useTransform(mouseY, [0, 1], [strength, -strength]);
  const frontX = useTransform(mouseX, [0, 1], [3 * strength, -3 * strength]);
  const frontY = useTransform(mouseY, [0, 1], [3 * strength, -3 * strength]);

  // Intro animation: move the "mouse" in two small circles around the center.
  useEffect(() => {
    const radius = 0.1;
    const controls = animate(0, Math.PI * 2, {
      duration: 1,
      ease: "linear",
      repeat: 1,
      onUpdate: (angle) => {
        mouseX.set(0.5 + radius * Math.sin(angle));
        mouseY.set(0.5 + radius * Math.cos(angle));
      },
      onComplete: () => {
        mouseX.set(0.5);
        mouseY.set(0.5);
      },
    });
    return () => controls.stop();
  }, [mouseX, mouseY]);

  const handleMouseMove = (e) => {
    if (!parallax) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative aspect-square w-full ${
        darkMode ? "bg-gray-950" : "bg-neutral-200"
      } rounded-full overflow-hidden`}
    >
      <motion.div style={{ rotateX, rotateY }} className="relative w-full h-full">
        {/* Background layer (decorative) */}
        <motion.img
          src={src1}
          alt=""
          className="absolute top-0 left-0 w-full h-full object-cover rounded-full"
          style={{ x: backX, y: backY, zIndex: 0 }}
        />
        {/* Front layer */}
        <motion.img
          src={src2}
          alt={alt}
          className="absolute top-0 left-0 w-full h-full object-cover rounded-full"
          style={{ x: frontX, y: frontY, zIndex: 1 }}
        />
      </motion.div>
    </div>
  );
}
