import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import Placeholder from "./Placeholder.jsx";
import WorkingManModel from "./workingmanmodel.jsx";
import { useLanguage } from "../hooks/languageContext.jsx";

export default function WebglPlaceholder({ onClose }) {
  const { lang } = useLanguage();

  return (
    <>
      <div className="absolute top-32 w-full z-20 flex flex-col items-center gap-4 text-amber-50 px-4 text-center">
        <p className="text-xl md:text-2xl font-bold">
          {lang === "es"
            ? "EN CONSTRUCCIÓN | ¡Portfolio 3D muy pronto!"
            : "WORK IN PROGRESS | 3D Portfolio Coming Soon!"}
        </p>
        <button
          onClick={onClose}
          className="px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 transition"
        >
          {lang === "es" ? "Volver al portfolio" : "Back to portfolio"}
        </button>
      </div>

      <Canvas
        className="w-full h-full"
        shadows
        camera={{ fov: 60, near: 0.1, far: 500, position: [0, 0, 18] }}
      >
        <OrbitControls />
        <ambientLight intensity={0.8} color={"#510077"} />
        <pointLight position={[2, 2, 4]} intensity={50} color={"#fcf3c8"} />
        <Suspense fallback={<Placeholder position-y={0.5} scale={[2, 3, 2]} />}>
          <WorkingManModel position={[0, -5, 0]} />
        </Suspense>
      </Canvas>

      <p className="absolute bottom-3 w-full z-20 px-4 text-center text-xs text-gray-400">
        "Low poly man working at a table with a laptop" (
        <a href="https://skfb.ly/o7XDs" target="_blank" rel="noopener noreferrer" className="underline">
          skfb.ly/o7XDs
        </a>
        ) by Agor_2012,{" "}
        <a
          href="http://creativecommons.org/licenses/by/4.0/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          CC BY 4.0
        </a>
      </p>
    </>
  );
}
