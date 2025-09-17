// components/animations/GrowingScrollLine.tsx
"use client";

import { useEffect, useRef, useState } from "react";

export default function GrowingScrollLine() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const pathRef = useRef<SVGPathElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [curvePath, setCurvePath] = useState("");
  const [containerHeight, setContainerHeight] = useState("100vh");

  useEffect(() => {
    const updateCurvePath = () => {
      const width = window.innerWidth;

      // Different curves for different screen sizes
      if (width < 768) {
        setCurvePath("M20,0 C40,30 60,30 80,100");
      } else if (width < 1024) {
        setCurvePath("M15,0 C35,40 65,40 85,100");
      } else {
        setCurvePath("M10,0 C30,50 70,50 90,100");
      }
    };

    // Set container height to match document height for continuous growth
    const updateContainerHeight = () => {
      const documentHeight = document.documentElement.scrollHeight;
      setContainerHeight(`${documentHeight}px`);
    };

    updateCurvePath();
    updateContainerHeight();
    
    window.addEventListener("resize", updateCurvePath);
    window.addEventListener("resize", updateContainerHeight);

    return () => {
      window.removeEventListener("resize", updateCurvePath);
      window.removeEventListener("resize", updateContainerHeight);
    };
  }, []);

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const maxScroll = documentHeight - windowHeight;
      
      // Calculate progress (0 to 1)
      const progress = maxScroll > 0 ? Math.min(scrollY / maxScroll, 1) : 0;
      setScrollProgress(progress);
    };

    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress);
    window.addEventListener("resize", updateScrollProgress);

    return () => {
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
    };
  }, []);

  useEffect(() => {
    if (pathRef.current) {
      const length = pathRef.current.getTotalLength();
      pathRef.current.style.strokeDasharray = length.toString();
      pathRef.current.style.strokeDashoffset = (length * (1 - scrollProgress)).toString();
    }
  }, [scrollProgress, curvePath]);

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 pointer-events-none z-[-10] overflow-hidden"
      style={{ height: containerHeight }}
    >
      <svg
        className="w-full h-full" // Changed from h-screen to h-full
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          ref={pathRef}
          d={curvePath}
          fill="none"
          stroke="var(--primary)"
          strokeWidth="3" // Thicker line for better visibility
          strokeLinecap="round"
          className=""
          style={{
            filter: "drop-shadow(0 0 10px var(--primary))",
          }}
        />


        {/* Additional decorative elements that grow with scroll */}
        <g opacity={0.3}>
          <path
            d="M25,0 C45,40 55,40 75,100"
            fill="none"
            stroke="var(--secondary)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M35,0 C55,30 45,30 65,100"
            fill="none"
            stroke="var(--highlights)"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </g>
      </svg>

      {/* Floating progress indicator */}
      <div
        className="absolute top-1/2 right-6 transform -translate-y-1/2 bg-background/90 backdrop-blur-md rounded-2xl p-4 border border-primary/30 shadow-lg"
        style={{
          opacity: scrollProgress > 0.1 && scrollProgress < 0.9 ? 1 : 0,
          transition: "opacity 0.3s ease, transform 0.3s ease",
          transform: `translateY(-50%) translateY(${scrollProgress * 20}px)`
        }}
      >
        <div className="text-center">
          <div className="text-2xl font-bold text-primary mb-1">
            {Math.round(scrollProgress * 100)}%
          </div>
          <div className="text-xs text-foreground/60">SCROLL PROGRESS</div>
        </div>
      </div>

      
    </div>
  );
}