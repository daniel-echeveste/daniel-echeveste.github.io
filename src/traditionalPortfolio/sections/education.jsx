import { motion } from "framer-motion";
import translations from "../components/translations";
import { useLanguage } from "../../hooks/languageContext";

const studies = [
  { key: "ULPGC", data: translations.Education.ULPGC, dates: "2017 - 2019" },
  { key: "Rincon", data: translations.Education.Rincon, dates: "2019 - 2022" },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function Education({ darkMode }) {
  const { t } = useLanguage();

  return (
    <section id="education" className={`py-20 ${darkMode ? "text-white" : "text-neutral-950"}`}>
      <div className="max-w-6xl mx-auto px-4 pt-20">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-4xl font-bold text-center mb-20"
        >
          {t(translations.Education)}
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-10"
        >
          {studies.map(({ key, data, dates }) => (
            <motion.div
              key={key}
              variants={cardVariants}
              className={`rounded-lg overflow-hidden hover:scale-105 shadow-md transition-all duration-300 ${
                darkMode ? "bg-gray-800 hover:bg-gray-700" : "hover:bg-neutral-100 hover:shadow-2xl"
              }`}
            >
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{t(data.Name)}</h3>
                <div className="flex items-center gap-2">
                  <img
                    src={darkMode ? "/icons/college-white.svg" : "/icons/college-brown.svg"}
                    className="w-6"
                    alt=""
                  />
                  {t(data.University)}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <img
                    src={darkMode ? "/icons/calendar-white.svg" : "/icons/calendar-brown.svg"}
                    className="w-4"
                    alt=""
                  />
                  {dates}
                </div>
                <p className={`mt-4 ${darkMode ? "text-gray-300" : "text-neutral-800"}`}>
                  {t(data.Details)}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
