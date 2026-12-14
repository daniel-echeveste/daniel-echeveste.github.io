import { About } from "./sections/about";
import { Certifications } from "./sections/certifications";
import { Experience } from "./sections/experience";
import { Skills } from "./sections/skills";
import { Projects } from "./sections/projects";
import { Education } from "./sections/education";
import { Footer } from "./sections/footer";
import { ContactForm } from "./sections/contact";

export default function Portfolio({ darkMode }) {
  return (
    <main
      className={`min-h-screen ${darkMode ? "bg-gray-900" : "bg-neutral-100"} text-white font-sans w-full`}
    >
      <About darkMode={darkMode} />
      <Experience darkMode={darkMode} />
      <Education darkMode={darkMode} />
      <Skills darkMode={darkMode} />
      <Projects darkMode={darkMode} />
      <Certifications darkMode={darkMode} />
      <ContactForm darkMode={darkMode} />
      <Footer darkMode={darkMode} />
    </main>
  );
}
