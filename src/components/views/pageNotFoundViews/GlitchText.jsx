import { motion } from "framer-motion";

export default function GlitchText() {
  return (
    <motion.h1
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-6xl font-extrabold text-purple-500 tracking-widest text-center"
    >
      404 ERROR
    </motion.h1>
  );
}
