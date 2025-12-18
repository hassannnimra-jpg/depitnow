import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-900 to-black text-white px-10 py-20">
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-4xl font-bold text-center mb-10 italic text-[#80]"

      >
        Contact DOCGAME
      </motion.h1>

      <motion.form
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-xl mx-auto bg-black/40 p-8 rounded-xl shadow-xl space-y-4"
      >
        <input
          className="w-full p-3 bg-black/60 rounded border border-pink-600"
          placeholder="Enter Your Name"
        />
        <input
          className="w-full p-3 bg-black/60 rounded border border-pink-600"
          placeholder="Email"
        />
        <textarea
          className="w-full p-3 bg-black/60 rounded border border-pink-600"
          placeholder="write Message"
        ></textarea>

        <motion.button
          whileHover={{ scale: 1.05 }}
          className="w-full p-3 bg-purple-600 hover:bg-pink-700 rounded-lg font-bold"
        >
          Send Message
        </motion.button>
      </motion.form>
    </div>
  );
}
