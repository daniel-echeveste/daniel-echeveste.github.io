import { useEffect } from "react";
import { useGLTF } from "@react-three/drei";
import { BackSide } from "three";

export default function WorkingManModel(props) {
  const { scene } = useGLTF("/models/working-man.glb");

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        child.material.shadowSide = BackSide;
      }
    });
  }, [scene]);

  return <primitive object={scene} {...props} />;
}
