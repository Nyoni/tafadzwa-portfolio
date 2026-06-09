import { Link } from "react-scroll";
import { useState } from "react";

export default function Sidebar() {
  const [active, setActive] = useState("hero");

  const navItems = [
    { name: "Home", to: "hero" },
    { name: "About", to: "about" },
    { name: "Experience", to: "experience" },
    { name: "Projects", to: "projects" },
    { name: "Contact", to: "contact" },
  ];

  return (
    <div className="hidden lg:flex flex-col justify-between h-screen w-64 px-10 py-12 fixed left-0 top-0">

      {/* TOP */}
      <div>
        <h1 className="text-2xl font-bold text-[#64ffda] mb-12">
          Tafadzwa
        </h1>

        <nav className="flex flex-col gap-6 text-sm tracking-wide">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              smooth={true}
              duration={500}
              onSetActive={() => setActive(item.to)}
              spy={true}
              className={`cursor-pointer flex items-center gap-3 transition-all ${
                active === item.to ? "text-[#64ffda]" : "text-gray-400"
              }`}
            >
              <span
                className={`h-[1px] w-8 transition-all ${
                  active === item.to
                    ? "bg-[#64ffda] w-12"
                    : "bg-gray-600"
                }`}
              ></span>

              {item.name}
            </Link>
          ))}
        </nav>
      </div>

      {/* BOTTOM */}
      <div className="flex flex-col gap-4 text-gray-500 text-sm">
        <a href="https://github.com/Nyoni" target="_blank">
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/tafadzwa-nyoni-1348762a5/" target="_blank">
          LinkedIn
        </a>
      </div>
    </div>
  );
}