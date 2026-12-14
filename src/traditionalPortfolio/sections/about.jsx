import RoundImage from "../components/roundImage";
import { motion } from "framer-motion";
import translations from "../components/translations";
import { useLanguage } from "../../hooks/languageContext";

export function About({ darkMode }) {
  const { t } = useLanguage();

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="about"
      className={`min-h-screen flex items-center justify-center pt-16 px-4 md:px-20 xl:px-80 ${
        darkMode ? "bg-gray-900 text-white" : "bg-stone-100 text-stone-950"
      } transition-colors duration-600`}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
        className="flex flex-col md:flex-row gap-10 w-full h-full"
      >
        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true, amount: 0.3 }}
          className="w-full md:w-1/3 h-full mt-10 flex justify-center md:justify-start"
        >
          <RoundImage
            src1="/imgs/mebg.webp"
            src2="/imgs/menobg.webp"
            alt={t(translations.About.PhotoAlt)}
            strength={6}
            parallax={true}
            darkMode={darkMode}
          />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="w-full md:w-2/3 h-full p-5"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-center md:text-left">
            {t(translations.About.Intro)}
          </h1>

          <p className="text-xl md:text-2xl mb-6 font-bold text-center md:text-left">
            Full Stack Developer | Frontend Developer
          </p>
          <p className="text-lg leading-relaxed mb-10 p-2 text-center md:text-left">
            {t(translations.About.Text)}
          </p>

          {/* Links */}
          <div className="flex justify-center md:justify-start gap-4 mb-10">
            <a
              href="https://www.linkedin.com/in/daniel-echeveste-gonz%C3%A1lez/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <img
                src={darkMode ? "/icons/linkedin-white.svg" : "/icons/linkedin-black.svg"}
                className="w-10 transition-all duration-300"
                alt="LinkedIn"
              />
            </a>
            <a
              href="https://github.com/daniel-echeveste"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <img
                src={darkMode ? "/icons/github-white2.svg" : "/icons/github-black.svg"}
                className="w-10 transition-all duration-300"
                alt="GitHub"
              />
            </a>
          </div>

          <div className="flex justify-center md:justify-start">
            <button
              onClick={scrollToContact}
              className={`px-6 py-3 rounded-full text-lg transition-all duration-300 ${
                darkMode
                  ? "bg-gray-700 text-white hover:bg-gray-600"
                  : "bg-stone-800 hover:bg-stone-700 text-stone-100"
              }`}
            >
              {t(translations.About.ContactMe)}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
