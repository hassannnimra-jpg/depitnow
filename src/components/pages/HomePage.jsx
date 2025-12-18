import { motion } from "framer-motion";
import GameScoreCounter from "../features/XpCounter.jsx";

export default function HomePage() {
  return (
    
    <div className="min-h-screen bg-gradient-to-b from-black to-pink-900 text-beige flex items-center justify-center">
     
      <GameScoreCounter />
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="text-center"
      >
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-4xl font-extrabold italic mb-4"
        >
         
        <span className="text-pink-100">Welcome to DOCGAMING</span>
        
        </motion.h1> 
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-lg opacity-90 text-[#F5EEDC]"
          
        >  
        <div>
           <img src="./src/assets/images (2).jpeg" alt="" className="w-500 h-100 object-cover "/>
           </div>
          Explore an entire universe of digital games and excitement.
        </motion.p>
      </motion.div>
    </div>
  );
}
