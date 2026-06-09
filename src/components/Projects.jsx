import { motion } from "framer-motion";

export default function Projects() {
  return (
    <section id="projects" className="px-10 lg:px-24 py-28">
      <h2 className="text-[#64ffda] text-2xl mb-10">03. Projects</h2>

      <div className="space-y-10">
        {[1, 2, 3].map((project) => (
          <div key={project} className="relative group">

            {/* Image */}
            <img
              src="https://via.placeholder.com/600x300"
              className="rounded-lg opacity-60 group-hover:opacity-100 transition"
            />

            {/* Overlay content */}
            <div className="absolute inset-0 flex flex-col justify-center p-6">
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-[#0a192f]/90 p-6 rounded-lg"
              >
                <h3 className="text-white text-xl">
                  Project {project}
                </h3>

                <p className="text-gray-400 mt-2">
                  Clean UI, modern performance-focused project.
                </p>
              </motion.div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
