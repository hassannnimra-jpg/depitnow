import { motion } from "framer-motion";

export default function ContactHeader() {
  return (
    <motion.h1
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="text-center text-4xl font-bold text-purple-400 py-10"
    >
      Contact GameVerse
    </motion.h1>
  );
}
