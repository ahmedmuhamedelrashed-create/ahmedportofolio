"use client";

import { useState, useEffect } from "react";

interface MousePosition {
  x: number;
  y: number;
  clientX: number;
  clientY: number;
  // Normalized coordinates from -1 to 1 (useful for 3D/three.js)
  normalizedX: number;
  normalizedY: number;
}

export const useMousePosition = () => {
  const [mousePosition, setMousePosition] = useState<MousePosition>({
    x: 0,
    y: 0,
    clientX: 0,
    clientY: 0,
    normalizedX: 0,
    normalizedY: 0,
  });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const { clientX, clientY } = event;
      const { innerWidth, innerHeight } = window;

      setMousePosition({
        x: clientX + (typeof window !== "undefined" ? window.scrollX : 0),
        y: clientY + (typeof window !== "undefined" ? window.scrollY : 0),
        clientX,
        clientY,
        normalizedX: (clientX / innerWidth) * 2 - 1,
        normalizedY: -(clientY / innerHeight) * 2 + 1,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return mousePosition;
};
