import { lazy, Suspense, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Portfolio from "./traditionalPortfolio/BasicPortfolio.jsx";
import NavigationBar from "./traditionalPortfolio/components/portfolioNavBar.jsx";
import { LanguageProvider } from "./hooks/languageContext.jsx";

// Three.js is heavy: only download it when the user opens the 3D view.
const WebglPlaceholder = lazy(() => import("./3D assets/WEBGLPlaceholder.jsx"));

function getInitialDarkMode() {
  const saved = localStorage.getItem("darkMode");
  return saved === null ? true : saved === "true";
}

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(getInitialDarkMode);
  const [isWebGL, setIsWebGL] = useState(false);

  useEffect(() => {
    localStorage.setItem("darkMode", String(isDarkMode));
  }, [isDarkMode]);

  useEffect(() => {
    document.body.style.overflow = isWebGL ? "hidden" : "auto";
  }, [isWebGL]);

  return (
    <LanguageProvider>
      <NavigationBar
        darkMode={isDarkMode}
        onDarkModeToggle={() => setIsDarkMode((d) => !d)}
        onWebGLToggle={() => setIsWebGL((v) => !v)}
      />

      <AnimatePresence>
        {isWebGL && (
          <motion.div
            key="webgl"
            initial={{ clipPath: "circle(0% at 50% 50%)" }}
            animate={{ clipPath: "circle(150% at 50% 50%)" }}
            exit={{ clipPath: "circle(0% at 50% 50%)" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="fixed top-0 left-0 w-screen h-screen z-10 bg-black overflow-hidden"
          >
            <Suspense fallback={null}>
              <WebglPlaceholder onClose={() => setIsWebGL(false)} />
            </Suspense>
          </motion.div>
        )}
      </AnimatePresence>

      <Portfolio darkMode={isDarkMode} />
    </LanguageProvider>
  );
}
