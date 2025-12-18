import { motion } from "framer-motion";

export default function GameCategorySlider() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1 }}
      className="flex gap-6 overflow-x-auto py-8 px-4 scrollbar-hide"
    >
      {["Action", "Adventure", "RPG", "Survival", "Open World"].map(
        (item, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.1 }}
            className="bg-pink-700/40 text-white px-10 py-4 rounded-full shadow-lg"
          >
            {item}
          </motion.div>
        )
      )}
    </motion.div>
  );
}
