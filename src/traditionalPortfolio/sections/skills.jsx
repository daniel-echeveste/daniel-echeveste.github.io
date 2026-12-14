import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import translations from "../components/translations";
import { useLanguage } from "../../hooks/languageContext";

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4 } },
};

export function Skills({ darkMode }) {
  const [activeTab, setActiveTab] = useState("Frontend");
  const { lang, t } = useLanguage();
  const tabs = translations.Skills.tabs;
  const textColor = darkMode ? "text-white" : "text-neutral-900";

  return (
    <section id="skills" className={`py-20 ${darkMode ? "text-white" : "text-neutral-950"}`}>
      <div className="max-w-6xl mx-auto px-4 pt-20">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-4xl font-bold text-center mb-20"
        >
          {t(translations.Skills)}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.2 }}
          className={`max-w-6xl mx-auto mt-10 p-4 ${
            darkMode ? "bg-gray-700" : "bg-neutral-100"
          } shadow-xl transition-all duration-300 rounded-xl`}
        >
          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-8 mb-5" role="tablist">
            {Object.entries(tabs).map(([key, label]) => (
              <button
                key={key}
                role="tab"
                aria-selected={activeTab === key}
                onClick={() => setActiveTab(key)}
                className={`px-4 py-2 rounded-full font-semibold transition ${
                  activeTab === key
                    ? darkMode
                      ? "bg-gray-950 text-gray-100"
                      : "bg-neutral-600 text-neutral-100"
                    : darkMode
                    ? "bg-gray-800 text-gray-100 hover:bg-gray-950"
                    : "bg-neutral-950 text-neutral-100 hover:bg-neutral-600"
                }`}
              >
                {t(label)}
              </button>
            ))}
          </div>

          {/* Column headers */}
          <div className={`w-full flex justify-between mb-4 font-bold pl-5 ${textColor}`}>
            <div className="w-1/2">{t(translations.Skills.skill)}</div>
            <div className="w-1/2">{t(translations.Skills.experience)}</div>
          </div>

          <AnimatePresence mode="wait">
            <motion.ul
              key={activeTab}
              variants={containerVariants}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className={`pl-5 space-y-2 ${textColor}`}
            >
              {translations.Skills[activeTab][lang].map(([skill, years]) => (
                <motion.li key={skill} variants={itemVariants} className="flex justify-between">
                  <div className="w-1/2">{skill}</div>
                  <div className="w-1/2">{years}</div>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
