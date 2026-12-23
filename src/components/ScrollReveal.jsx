import { motion } from "framer-motion";

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  y = 35,
  duration = 0.6
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -50px 0px" }}
      transition={{
        duration,
        delay,
        ease: [0.215, 0.61, 0.355, 1] // smooth cubic bezier for natural spring-like reveal
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
