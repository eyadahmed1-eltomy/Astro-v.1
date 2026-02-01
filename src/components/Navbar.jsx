import { useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-bg-dark/80 backdrop-blur-md shadow-lg py-4" : "bg-transparent py-6"}`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div
          className="text-2xl font-black font-orbitron text-text-main cursor-pointer"
          onClick={() => scrollToSection("home")}
        >
          <span className="text-primary text-shadow-glow">
            <i className="fa-solid fa-rocket mr-2"></i>ASTRO
          </span>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden z-50" onClick={() => setIsOpen(!isOpen)}>
          <div
            className={`w-8 h-0.5 bg-white mb-1.5 transition-all ${isOpen ? "rotate-45 translate-y-2" : ""}`}
          ></div>
          <div
            className={`w-8 h-0.5 bg-white mb-1.5 transition-all ${isOpen ? "opacity-0" : ""}`}
          ></div>
          <div
            className={`w-8 h-0.5 bg-white mb-1.5 transition-all ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}
          ></div>
        </div>

        <ul
          className={`fixed md:static top-0 left-0 w-full md:w-auto h-screen md:h-auto bg-bg-darker md:bg-transparent flex flex-col md:flex-row items-center justify-center gap-8 transition-transform duration-300 ease-in-out md:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full md:transform-none"}`}
        >
          {["home", "about", "services", "projects", "employees"].map(
            (item) => (
              <li key={item}>
                <a
                  onClick={() => scrollToSection(item)}
                  className="text-text-muted hover:text-primary transition-colors duration-300 font-medium cursor-pointer capitalize text-lg md:text-base relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                </a>
              </li>
            ),
          )}
          <li className="flex items-center gap-4">
            <button
              className="w-10 h-10 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-all flex items-center justify-center"
              aria-label="Toggle Language"
            >
              EN
            </button>
            <button
              className="w-10 h-10 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-all flex items-center justify-center"
              aria-label="Toggle Dark Mode"
            >
              <i className="fa-solid fa-moon"></i>
            </button>
          </li>
          <li>
            <a
              onClick={() => scrollToSection("contact")}
              className="px-6 py-2 border border-primary text-primary rounded-full hover:bg-primary hover:text-white transition-all duration-300 shadow-[0_0_10px_rgba(56,189,248,0.2)] hover:shadow-[0_0_20px_var(--color-primary)] cursor-pointer"
            >
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
