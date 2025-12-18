import { motion } from "framer-motion";

export default function PageNotFound() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-6xl font-extrabold text-purple-500 tracking-wider"
      >
        404 — Page Not Found
      </motion.h1>
    </div>
  );
}
