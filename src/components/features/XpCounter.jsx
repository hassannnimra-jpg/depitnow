import { useState } from "react";
import { motion } from "framer-motion";

export default function XpCounter() {
  const [xp, setXp] = useState(0);

  const increment = () => setXp(xp + 10);
  const decrement = () => xp > 0 && setXp(xp - 10);
  const reset = () => setXp(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-blue-900/40 backdrop-blur-lg p-2 rounded-2xl shadow-xl text-white max-w-md mx-auto mt-8"
    >
      <h2 className="text-3xl font-bold text-center text-pink-2000 mb-6">
        Xp Counter DOCgAmE
      </h2>

      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.4 }}
        className="text-center text-5xl font-extrabold mb 4 text-white-500"
      >
        {xp}
      </motion.div>

      <div className="flex justify-right gap-2 mt-4">
        <motion.button
          whileHover={{ scale: 1.1 }}
          onClick={increment}
          className="px-5 py-2 bg-pink-500 rounded-lg font-semibold"
        >
          +10 XP
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          onClick={decrement}
          className="px-5 py-2 bg-pink-500 rounded-lg font-semibold"
        >
          -10 XP
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          onClick={reset}
          className="px-5 py-2 bg-indigo-600 rounded-lg font-semibold"
        >
          Reset
        </motion.button>
      </div>
    </motion.div>
  );
}