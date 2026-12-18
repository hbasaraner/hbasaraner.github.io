"use client";

import { Hero } from "@/components/ui/Hero";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { LogoMark } from "@/components/ui/LogoMark";
import { motion } from "framer-motion";
import { useState, useEffect, useMemo } from "react";

const MOBILE = 768;
const TABLET = 1024;

/**
 * Landing page: animated chequered grid background sized to the viewport,
 * with the intro and social links on top.
 */
export default function Home() {
  const [gridConfig, setGridConfig] = useState({
    cols: 20,
    rows: 20,
    squareSize: 40,
    squareGap: 50,
  });

  useEffect(() => {
    const calculateGridSize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      let squareSize, squareGap;
      if (vw < MOBILE) {
        squareSize = 20;
        squareGap = 30;
      } else if (vw < TABLET) {
        squareSize = 30;
        squareGap = 40;
      } else {
        squareSize = 40; // Desktop
        squareGap = 50;
      }

      const cols = Math.ceil(vw / squareGap) + 2;
      const rows = Math.ceil(vh / squareGap) + 2;

      setGridConfig({ cols, rows, squareSize, squareGap });
    };

    calculateGridSize();

    const handleResize = () => calculateGridSize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Chequered pattern (every other square); the wave delay grows with the
  // distance from the top-left corner.
  const cells = useMemo(() => {
    const list = [];
    for (let row = 0; row < gridConfig.rows; row++) {
      for (let col = 0; col < gridConfig.cols; col++) {
        if ((row + col) % 2 === 0) {
          const distance = Math.sqrt(row * row + col * col);
          list.push({
            id: `cell-${row}-${col}`,
            row,
            col,
            delay: distance * 0.08,
          });
        }
      }
    }
    return list;
  }, [gridConfig.rows, gridConfig.cols]);

  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Wave Effect Background */}
      <div className="absolute inset-0 pointer-events-none">
        {cells.map(({ id, row, col, delay }) => (
          <motion.div
            key={id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 0.1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 2.5,
              delay,
              repeat: Infinity,
              repeatDelay: 4,
              ease: "easeInOut",
            }}
            className="absolute"
            style={{
              left: col * gridConfig.squareGap,
              top: row * gridConfig.squareGap,
              width: gridConfig.squareSize,
              height: gridConfig.squareSize,
            }}
          >
            <LogoMark />
          </motion.div>
        ))}
      </div>

      <ThemeToggle />

      <Hero />
    </main>
  );
}
