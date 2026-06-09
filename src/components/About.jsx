import { motion } from "framer-motion";
import { fadeUp } from "../utils/animations";

export default function About() {
  return (
    <motion.section
      id="about"
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="px-10 lg:px-24 py-28"
    >

      <h2 className="text-[#64ffda] text-2xl mb-6">
        01. About
      </h2>

      <p className="text-gray-400 max-w-2xl leading-relaxed">
        I enjoy creating clean, scalable and modern web applications
        with a focus on performance and user experience.
      </p>

    </motion.section>
  );
}
