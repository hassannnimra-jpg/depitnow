import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <div className="text-center py-20 text-white">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-6xl font-extrabold text-purple-400"
      >
        GameVerse Universe
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-lg mt-4 opacity-80"
      >
        Discover the next generation of gaming experiences.
      </motion.p>
    </div>
  );
}
