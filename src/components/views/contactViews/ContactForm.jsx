import { motion } from "framer-motion";

export default function ContactForm() {
  return (
    <motion.form
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-xl mx-auto bg-black/40 p-8 rounded-xl space-y-4 text-white"
    >
      <input
        className="w-full p-3 bg-black/70 border border-purple-600 rounded"
        placeholder="Name"
      />
      <input
        className="w-full p-3 bg-black/70 border border-purple-600 rounded"
        placeholder="Email"
      />
      <textarea
        className="w-full p-3 bg-black/70 border border-purple-600 rounded"
        placeholder="Message"
      ></textarea>

      <motion.button
        whileHover={{ scale: 1.07 }}
        className="w-full p-3 bg-purple-600 rounded-lg font-bold"
      >
        Send
      </motion.button>
    </motion.form>
  );
}
