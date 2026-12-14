import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import translations from "./translations";
import { useLanguage } from "../../hooks/languageContext";

const fadeIn = {
  initial: { opacity: 0, y: -10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1 },
};

const iconSwap = {
  initial: { x: -30, y: 6, opacity: 0, scale: 0.5 },
  animate: { x: 0, y: 0, opacity: 1, scale: 1 },
  exit: { x: 30, y: 12, opacity: 0, scale: 0.5 },
  transition: { duration: 0.5 },
  style: { position: "absolute" },
};

export default function NavigationBar({ darkMode, onDarkModeToggle, onWebGLToggle }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuMobileRef = useRef(null);
  const menuButtonRef = useRef(null);
  const { t, toggleLang } = useLanguage();
  const sections = translations.sections;

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (!element) return;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    element.scrollIntoView({ block: "start", behavior: isMobile ? "auto" : "smooth" });
  };

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    scrollToSection(sectionId);
    setMenuOpen(false);
  };

  // Close the mobile menu when clicking outside it
  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (event) => {
      if (
        !menuMobileRef.current?.contains(event.target) &&
        !menuButtonRef.current?.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  const roundButton = `fixed md:top-2 md:w-10 md:h-10 top-1 px-4 py-4 w-6 h-6 flex items-center justify-center
    text-white rounded-full shadow-md z-[100] transition duration-300 opacity-95 overflow-hidden ${
      darkMode
        ? "bg-gray-900 border-gray-500 hover:border-2"
        : "bg-[#96d1ff] border-[#3daaff] hover:border-2"
    }`;

  return (
    <div className={`text-white font-sans text-lg ${darkMode ? "bg-gray-900" : "bg-neutral-950"}`}>
      <nav
        className={`fixed top-0 w-full min-h-[40px] flex justify-between items-center transition-all duration-1000 z-[100] ${
          darkMode
            ? "bg-gray-900/80 drop-shadow-[0_2px_20px_rgba(255,255,255,0.2)]"
            : "bg-neutral-950/80 drop-shadow-[0_2px_20px_#461901]"
        }`}
      >
        <motion.button
          {...fadeIn}
          onClick={() => {
            setMenuOpen(false);
            onWebGLToggle();
          }}
          className="ml-4 md:ml-10 text-sm px-3 py-1 rounded-full border border-white/30 text-white/80 hover:text-white hover:border-white/60 transition-colors"
        >
          3D · beta
        </motion.button>

        {/* Hamburger button */}
        <button
          ref={menuButtonRef}
          className="md:hidden text-white text-3xl mr-2"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={t(translations.Nav.menu)}
          aria-expanded={menuOpen}
        >
          ☰
        </button>

        {/* Desktop menu */}
        <div className="max-w-6xl mx-auto px-4 py-4 justify-between items-center hidden md:flex">
          <div className="space-x-6 mx-auto">
            {sections.map((section) => (
              <motion.a
                key={section.id}
                href={`#${section.id}`}
                {...fadeIn}
                onClick={(e) => handleNavClick(e, section.id)}
                className={`transition-colors rounded-xl py-3 px-2 ${
                  darkMode
                    ? "hover:bg-gray-800 hover:text-white text-white/80"
                    : "hover:bg-neutral-700 hover:text-white text-neutral-50/80"
                }`}
              >
                {t(section)}
              </motion.a>
            ))}
            {/* Resume download */}
            <motion.a
              target="_blank"
              rel="noopener noreferrer"
              href={t(translations.Nav.cvFile)}
              aria-label={t(translations.Nav.downloadCV)}
              {...fadeIn}
              className={`${
                darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-neutral-800 hover:bg-neutral-700"
              } hidden md:inline-flex rounded-2xl px-4 py-2 items-center transition-all duration-300`}
            >
              <span className="hidden l:inline-flex">{t(translations.Nav.downloadCV)}</span>
              <img src="/icons/download-white.svg" className="w-6 ml-2" alt="" />
            </motion.a>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              ref={menuMobileRef}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className={`${
                darkMode ? "bg-gray-900" : "bg-neutral-950/80"
              } md:hidden fixed top-[40px] left-0 w-full px-6 py-4 space-y-4`}
            >
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={(e) => handleNavClick(e, section.id)}
                  className={`block text-lg rounded-xl py-2 px-4 transition-colors ${
                    darkMode ? "hover:bg-gray-800 text-white/90" : "hover:bg-neutral-800 text-white"
                  }`}
                >
                  {t(section)}
                </a>
              ))}
              <a
                href={t(translations.Nav.cvFile)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-lg rounded-xl py-2 px-4 hover:bg-gray-800"
              >
                {t(translations.Nav.downloadCV)}
                <img src="/icons/download-white.svg" className="w-5" alt="" />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Dark mode toggle */}
      <button
        onClick={onDarkModeToggle}
        aria-label={t(translations.Nav.darkMode)}
        className={`${roundButton} md:right-4 right-14`}
      >
        <AnimatePresence mode="wait">
          <motion.span key={darkMode ? "moon" : "sun"} {...iconSwap} aria-hidden="true">
            {darkMode ? "🌙" : "☀️"}
          </motion.span>
        </AnimatePresence>
      </button>

      {/* Language toggle */}
      <button
        onClick={toggleLang}
        aria-label={t(translations.Nav.language)}
        className={`${roundButton} md:right-16 right-24`}
      >
        <AnimatePresence mode="wait">
          <motion.span key={t({ en: "en", es: "es" })} {...iconSwap}>
            <img
              src={t({ en: "/icons/uk.svg", es: "/icons/spain.svg" })}
              className="w-6 h-6 rounded-full"
              alt=""
            />
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  );
}
