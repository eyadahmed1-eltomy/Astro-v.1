import { useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();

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
      // Small offset for fixed header
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const navItems = ["home", "about", "services", "projects", "employees"];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-bg-dark/80 backdrop-blur-md shadow-lg py-4"
          : "bg-transparent py-6"
      }`}
      dir={language === "ar" ? "rtl" : "ltr"}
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
        <div
          className="md:hidden z-50 cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div
            className={`w-8 h-0.5 bg-text-main mb-1.5 transition-all ${
              isOpen ? "rotate-45 translate-y-2" : ""
            }`}
          ></div>
          <div
            className={`w-8 h-0.5 bg-text-main mb-1.5 transition-all ${
              isOpen ? "opacity-0" : ""
            }`}
          ></div>
          <div
            className={`w-8 h-0.5 bg-text-main mb-1.5 transition-all ${
              isOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          ></div>
        </div>

        <ul
          className={`fixed md:static top-0 left-0 w-full md:w-auto h-screen md:h-auto bg-bg-darker md:bg-transparent flex flex-col md:flex-row items-center justify-center gap-8 transition-transform duration-300 ease-in-out md:translate-x-0 ${
            isOpen
              ? "translate-x-0"
              : language === "ar"
                ? "translate-x-full md:transform-none"
                : "-translate-x-full md:transform-none"
          }`}
        >
          {navItems.map((item) => (
            <li key={item}>
              <a
                onClick={() => scrollToSection(item)}
                className="text-text-muted hover:text-primary transition-colors duration-300 font-medium cursor-pointer capitalize text-lg md:text-base relative group"
              >
                {t(`nav.${item}`)}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
          ))}
          <li className="flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="w-10 h-10 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-all flex items-center justify-center font-bold"
              aria-label="Toggle Language"
            >
              {language === "en" ? "AR" : "EN"}
            </button>
            <button
              onClick={toggleTheme}
              className="w-10 h-10 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-all flex items-center justify-center"
              aria-label="Toggle Dark Mode"
            >
              {theme === "dark" ? (
                <i className="fa-solid fa-sun"></i>
              ) : (
                <i className="fa-solid fa-moon"></i>
              )}
            </button>
          </li>
          <li>
            <a
              onClick={() => scrollToSection("contact")}
              className="px-6 py-2 border border-primary text-primary rounded-full hover:bg-primary hover:text-white transition-all duration-300 shadow-[0_0_10px_rgba(56,189,248,0.2)] hover:shadow-[0_0_20px_var(--color-primary)] cursor-pointer"
            >
              {t("nav.contact")}
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
