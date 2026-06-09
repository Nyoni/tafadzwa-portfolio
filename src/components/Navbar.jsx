import { useState, useEffect } from "react";
import { Link } from "react-scroll";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      setScrolled(window.scrollY > 50);
    });
  }, []);

  const navItems = ["about", "experience", "projects", "contact"];

  return (
    <nav
      className={`fixed w-full z-50 transition ${
        scrolled ? "bg-[#0a192f]/90 shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto flex justify-between p-6">
        <h1 className="text-[#64ffda] font-bold text-lg">TN</h1>

        <ul className="hidden md:flex gap-8">
          {navItems.map((item, i) => (
            <Link
              key={i}
              to={item}
              smooth={true}
              className="cursor-pointer hover:text-[#64ffda]"
            >
              0{i + 1}. {item}
            </Link>
          ))}
        </ul>

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden">
          ☰
        </button>
      </div>

      {menuOpen && (
        <div className="flex flex-col items-center py-6 bg-[#112240]">
          {navItems.map((item, i) => (
            <Link
              key={i}
              to={item}
              smooth={true}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}