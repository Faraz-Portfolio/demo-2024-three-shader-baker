import { useGLTF } from "@react-three/drei";

import { ShirtMaterial } from "./ShirtMaterial";
import { SkirtMaterial } from "./SkirtMaterial";

export function Clothes({ seed }: { seed: number }) {
  const { nodes, materials } = useGLTF(
    "/demo-2024-three-shader-baker/skirt_and_t-shirt.glb"
  ) as any;

  return (
    <group>
      <mesh
        name="Skirt"
        castShadow
        receiveShadow
        geometry={nodes.Object_4.geometry}
        material={materials.skirt}
      >
        <SkirtMaterial seed={seed} />
      </mesh>
      <mesh
        name="Shirt"
        castShadow
        receiveShadow
        geometry={nodes.Object_5.geometry}
      >
        <ShirtMaterial seed={seed} />
      </mesh>
    </group>
  );
}
