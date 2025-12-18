import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-white text-pink px-8 py-4 shadow-lg flex justify-between items-center"
    >
      <motion.h1
        whileHover={{ scale: 1.1 }}
        className="text-3xl font-bold tracking-wider text-pink-800 italic"
      >
        DOCGAMING
      </motion.h1>

      <div className="flex gap-8 text-lg font-medium">
        <Link className="hover:text-pink-400 transition" to="/">
          Home
        </Link>
        <Link className="hover:text-pink-400 transition" to="/about">
          About
        </Link>
        <Link className="hover:text-pink-400 transition" to="/contact">
          Contact
        </Link>
      </div>
    </motion.nav>
  );
}
