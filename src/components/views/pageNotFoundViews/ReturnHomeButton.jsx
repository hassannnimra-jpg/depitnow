import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function ReturnHomeButton() {
  return (
    <motion.div whileHover={{ scale: 1.1 }} className="text-center mt-10">
      <Link
        to="/"
        className="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold"
      >
        Return to Home
      </Link>
    </motion.div>
  );
}
