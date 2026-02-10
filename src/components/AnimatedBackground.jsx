import { motion } from "framer-motion";

export default function AnimatedBackground() {
  return (
    <motion.div
      className="fixed top-0 left-0 w-full h-full bg-gradient-to-r from-purple-500 via-pink-500 to-red-500"
      animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
    />
  );
}