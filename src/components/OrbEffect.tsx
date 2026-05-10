import { motion, useScroll, useTransform } from "motion/react";

export default function OrbEffect() {
  const { scrollYProgress } = useScroll();
  
  const x = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], ["80%", "10%", "90%", "20%", "85%"]);
  const y = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], ["10%", "40%", "70%", "30%", "90%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.5, 0.8]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0.3, 0.6, 0.6, 0.3]);

  return (
    <motion.div
      style={{
        x,
        y,
        scale,
        rotate,
        opacity,
        position: 'fixed',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(204, 255, 0, 0.15) 0%, rgba(204, 255, 0, 0) 70%)',
        filter: 'blur(60px)',
        zIndex: -1,
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    />
  );
}
