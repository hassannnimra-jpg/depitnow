import { motion } from "framer-motion";

export default function AboutIntro() {
  return (
    <motion.div
      className="p-10 text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-4xl font-bold text-purple-400">About GameVerse</h1>
      <p className="text-lg mt-4 opacity-80">
        GameVerse brings next-level gaming visuals, mechanics, and UI
        animations.
      </p>
    </motion.div>
  );
}
