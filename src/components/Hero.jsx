import { motion } from "framer-motion";
import { fadeUp, stagger } from "../utils/animations";

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center px-10 lg:px-24">

      <motion.div variants={stagger} initial="hidden" animate="show" className="max-w-2xl">

        <motion.p variants={fadeUp} className="text-[#64ffda] mb-4">
          Hi, my name is
        </motion.p>

        <motion.h1 variants={fadeUp} className="text-5xl lg:text-7xl font-bold leading-tight">
          Tafadzwa Nyoni.
        </motion.h1>

        <motion.h2 variants={fadeUp} className="text-4xl lg:text-6xl text-gray-500 mt-2">
          I build things for the web.
        </motion.h2>

        <motion.p variants={fadeUp} className="mt-6 text-gray-400 max-w-lg">
          I’m a webmaster specializing in building exceptional digital experiences.
        </motion.p>

      </motion.div>

    </section>
  );
}