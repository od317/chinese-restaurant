// components/3d/LazyRamenScene.tsx
"use client";

import { useRef, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { RamenModel } from "./RamenModel";

export default function LazyRamenScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasBeenVisible, setHasBeenVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // If the component is in the viewport
        if (entry.isIntersecting) {
          setIsVisible(true);
          setHasBeenVisible(true);
          // Disconnect observer after first visibility to avoid repeated calls
          observer.disconnect();
        }
      },
      { threshold: 0.1 } // Trigger when 10% of the component is visible
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-96 md:h-[500px] rounded-lg overflow-hidden"
    >
      {isVisible ? (
        <Canvas camera={{ position: [4, 3,6], fov: 60 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={0.8} />
          <pointLight position={[-5, 5, 5]} intensity={0.4} />

          <RamenModel position={[0, 0, 0]} />
        </Canvas>
      ) : hasBeenVisible ? (
        // Show nothing if already loaded before (during tab switching, etc.)
        <div className="w-full h-full bg-gray-100 animate-pulse rounded-lg"></div>
      ) : (
        // Loading placeholder
        <div className="w-full h-full bg-gradient-to-br from-highlights/20 to-primary/10 flex items-center justify-center rounded-lg">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-primary font-medium">
              Loading delicious ramen...
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
