import { motion } from "framer-motion";

export default function MissionVision() {
  return (
    <div className="grid md:grid-cols-2 gap-10 text-white p-10">
      <motion.div
        initial={{ x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-black/40 p-6 rounded-xl"
      >
        <h2 className="text-2xl font-bold text-purple-400">Our Mission</h2>
        <p className="mt-3 opacity-80">
          To revolutionize digital gaming with immersive experiences.
        </p>
      </motion.div>

      <motion.div
        initial={{ x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-black/40 p-6 rounded-xl"
      >
        <h2 className="text-2xl font-bold text-purple-400">Our Vision</h2>
        <p className="mt-3 opacity-80">
          To create a global platform for future gamers.
        </p>
      </motion.div>
    </div>
  );
}
