import translations from "../components/translations";
import { useLanguage } from "../../hooks/languageContext";

export function Footer({ darkMode }) {
  const { t } = useLanguage();

  return (
    <footer
      id="footer"
      className={`py-6 text-center text-gray-400 border-t ${
        darkMode ? "bg-gray-900 border-gray-800" : "bg-neutral-950 border-neutral-200"
      }`}
    >
      <p>
        © {new Date().getFullYear()} Daniel Echeveste - Developer
      </p>

      <nav className="mt-4" aria-label={t(translations.Footer.navigation)}>
        <p>{t(translations.Footer.navigation)}</p>
        <ul className="flex justify-center flex-wrap mt-2">
          {translations.sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className="hover:underline mx-2">
                {t(section)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}
