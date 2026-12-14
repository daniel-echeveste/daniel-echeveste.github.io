import { motion } from "framer-motion";
import translations from "../components/translations";
import { useLanguage } from "../../hooks/languageContext";

const certifications = [
  {
    name: "THREE.JS",
    issuer: "Bruno Simon",
    date: "Jun 2025",
    url: "https://threejs-journey.com/certificate/view/41769",
  },
];

export function Certifications({ darkMode }) {
  const { t } = useLanguage();
  const labels = translations.Certifications;

  return (
    <section id="certifications" className={`py-20 ${darkMode ? "text-white" : "text-neutral-950"}`}>
      <div className="max-w-6xl mx-auto px-4 pt-20">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-12"
        >
          {t(labels)}
        </motion.h2>

        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className={`rounded-lg overflow-hidden ${darkMode ? "bg-gray-950" : "bg-neutral-100"}`}
          >
            {/* Header */}
            <div
              className={`grid grid-cols-4 gap-4 p-4 font-semibold text-center ${
                darkMode ? "bg-gray-950 text-white" : "bg-neutral-500 text-neutral-100"
              }`}
            >
              <p>{t(labels.cert)}</p>
              <p>{t(labels.issuer)}</p>
              <p>{t(labels.date)}</p>
              <p>{t(labels.ver)}</p>
            </div>

            {certifications.map((cert, index) => (
              <motion.div
                key={cert.url}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.2 }}
                className={`grid grid-cols-4 gap-4 p-4 text-center shadow-[10px_10px_15px_-3px_rgb(0,0,0,0.1)] ${
                  darkMode
                    ? index % 2 === 0
                      ? "bg-gray-700 hover:bg-gray-500"
                      : "bg-gray-600 hover:bg-gray-500"
                    : "bg-neutral-200 hover:bg-neutral-100"
                }`}
              >
                <p>{cert.name}</p>
                <p>{cert.issuer}</p>
                <p>{cert.date}</p>
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`underline transition ${
                    darkMode ? "text-blue-300 hover:text-blue-400" : "text-blue-800 hover:text-blue-900"
                  }`}
                >
                  {t(labels.ver)}
                </a>
              </motion.div>
            ))}
            <div className={`${darkMode ? "bg-gray-800" : "bg-neutral-300"} h-4`}></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
