import { motion } from "framer-motion";

const cards = [
  { title: "Fast Gameplay", desc: "Optimized for smooth performance." },
  { title: "Futuristic UI", desc: "A new age of interactive design." },
  { title: "Cross-Platform", desc: "Play anywhere, anytime." },
];

export default function FeatureCards() {
  return (
    <div className="grid md:grid-cols-3 gap-8 p-10">
      {cards.map((c, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.3 }}
          className="bg-purple-900/30 text-white p-6 rounded-xl shadow-xl backdrop-blur-lg"
        >
          <h3 className="text-2xl font-bold mb-3">{c.title}</h3>
          <p className="opacity-80">{c.desc}</p>
        </motion.div>
      ))}
    </div>
  );
}
