import { useState } from "react";

export default function Experience() {
  const [active, setActive] = useState(0);

  const jobs = [
    {
      company: "Freelance",
      role: "Webmaster",
      desc: "Building scalable web applications.",
    },
    {
      company: "Startup",
      role: "Frontend Developer",
      desc: "Developing UI systems with React.",
    },
  ];

  return (
    <section id="experience" className="px-10 lg:px-24 py-28">

      <h2 className="text-[#64ffda] text-2xl mb-10">
        02. Experience
      </h2>

      <div className="flex gap-12">

        {/* Tabs */}
        <div className="flex flex-col border-l border-gray-700">
          {jobs.map((job, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`px-4 py-2 text-left transition ${
                active === i
                  ? "text-[#64ffda] border-l-2 border-[#64ffda]"
                  : "text-gray-500"
              }`}
            >
              {job.company}
            </button>
          ))}
        </div>

        {/* Content */}
        <div>
          <h3 className="text-white text-xl">
            {jobs[active].role}
          </h3>

          <p className="text-gray-400 mt-3 max-w-md">
            {jobs[active].desc}
          </p>
        </div>

      </div>
    </section>
  );
}