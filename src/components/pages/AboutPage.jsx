import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FFC9E3] text-white px-10 py-20">
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-4xl font-bold text-pink-800 mb-10"
      >
        About DOCGAME
      </motion.h1>

      <motion.div
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-pink-800 p-8"
      >
        <div className="flex gap-3 mb-3">
    <img src="./src/assets/images (1).jpeg" alt="" className="w-50 h-50 object-cover rounded-lg" />
    <img src="./src/assets/images.jpeg" alt="" className="w-50 h-50 object-cover rounded-lg" />
    <img src="./src/assets/download.jpeg"     alt="" className="w-50 h-50 object-cover rounded-lg" />
    <img src="./src/assets/images (3).jpeg"     alt="" className="w-50 h-50 object-cover rounded-lg" />
  </div>
        
        
        
       
         <p className="text-lg leading-relaxed">

DOCGAMEING is a modern gaming platform designed to deliver high-quality digital gameplay with a sleek, futuristic React interface.
Enjoy fast, immersive, and visually powerful gaming experiences.

        </p>
      </motion.div>
    </div>
  );
}
