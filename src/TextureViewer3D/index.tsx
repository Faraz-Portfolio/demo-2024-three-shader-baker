import { Html } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { useShaderBaker } from "three-shader-baker/react";
import { Canvas } from "./Canvas";

export function TextureViewer3D({ onRandomize }: { onRandomize: () => void }) {
  const gl = useThree((state) => state.gl);
  const events = useThree((state) => state.events);
  const scene = useThree((state) => state.scene);
  const { bake, renderTargets } = useShaderBaker();
  const fbos = useMemo(() => Object.values(renderTargets), [renderTargets]);
  const inputRef = useRef<HTMLInputElement>(null);

  const shirtFbo = fbos[1];
  const skirtFbo = fbos[0];

  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    for (const [uuid, texture] of Object.entries(renderTargets)) {
      const obj = scene.getObjectByProperty("uuid", uuid);
      texture["__texturePreview_name"] = obj?.name || "Unknown";
    }
  }, [renderTargets]);

  const onRebake = () => {
    const size = parseInt(inputRef.current.value);
    bake(null, { size });
    for (const fbo of fbos) {
      fbo["__texturePreview_needsUpdate"] = true;
    }
  };

  useEffect(() => {
    if (!events.connected) return;

    const parentElement = events.connected;
    const container = document.createElement("div");
    parentElement.parentElement.appendChild(container);

    const root = createRoot(container);
    root.render(
      <>
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            padding: "1rem",
            width: "100%",
            zIndex: 1000,
            maxWidth: "600px",
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "monospace",
                fontSize: "1.2rem",
                marginBottom: "0.5rem",
                color: "black",
              }}
            >
              Texture Size:
            </p>
            <input
              type="number"
              style={{
                width: "100%",
                padding: "0.5rem",
                fontSize: "1rem",
                color: "black",
                backgroundColor: "white",
                borderRadius: "4px",
                border: "none",
              }}
              ref={inputRef}
              defaultValue={2048}
            />
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: "0.5rem",
            }}
          >
            <button
              style={{
                flex: "1",
                padding: "0.5rem 1rem",
                fontSize: "1rem",
                backgroundColor: "white",
                color: "black",
                border: "none",
                borderRadius: "4px",
              }}
              onClick={onRandomize}
            >
              Randomize 🎲
            </button>
            <button
              onClick={onRebake}
              style={{
                flex: "1",
                marginLeft: "0.5rem",
                padding: "0.5rem 1rem",
                fontSize: "1rem",
                backgroundColor: "white",
                color: "black",
                border: "none",
                borderRadius: "4px",
              }}
            >
              Bake! 🍰
            </button>
          </div>
        </div>
      </>
    );

    parentElement.parentElement.style.display = "flex";

    parentElement.style.flex = "1";
    parentElement.style.width = "50%";

    return () => {
      root.unmount();
      container.remove();
    };
  }, [onRebake, hidden, events.connected]);

  return (
    <>
      <Html
        transform
        center
        scale={hidden ? 0 : 0.05}
        position={[0.5, 1.25, 0.2]}
      >
        <>
          <Canvas fbo={shirtFbo} gl={gl} />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="200"
            height="100"
            viewBox="0 0 200 100"
            style={{
              position: "absolute",
              top: "50%",
              left: "0",
              transform: "translate(-100%, -50%)",
              zIndex: 1000,
            }}
          >
            <line
              x1="0"
              y1="50"
              x2="200"
              y2="50"
              stroke="white"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <circle cx="20" cy="50" r="20" fill="white" />
          </svg>
        </>
      </Html>
      <Html
        transform
        center
        scale={hidden ? 0 : 0.05}
        position={[-0.6, 0.5, 0.2]}
      >
        <>
          <Canvas fbo={skirtFbo} gl={gl} />

          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="200"
            height="100"
            viewBox="0 0 200 100"
            style={{
              position: "fixed",
              top: "50%",
              right: "0",
              transform: "translate(100%, -50%)",
              zIndex: 1000,
            }}
          >
            <line
              x1="0"
              y1="50"
              x2="180"
              y2="50"
              stroke="white"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <circle cx="180" cy="50" r="20" fill="white" />
          </svg>
        </>
      </Html>
    </>
  );
}
