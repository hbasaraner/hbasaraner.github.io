"use client";

import { SocialLinks } from "@/components/ui/SocialLinks";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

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

  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Wave Effect Background */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: gridConfig.rows }).map((_, row) =>
          Array.from({ length: gridConfig.cols }).map((_, col) => {
            // Only render chequered pattern (every other square)
            if ((row + col) % 2 !== 0) return null;

            // Calculate wave delay based on distance from top-left corner
            const distance = Math.sqrt(row * row + col * col);
            const delay = distance * 0.08; // Wave timing

            return (
              <motion.div
                key={`${row}-${col}`}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0, 0.1, 0],
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: 2.5,
                  delay: delay,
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
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 512 512"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-foreground"
                >
                  <path
                    d="M167.135 153.6H218.494L205.655 204.8H154.296L167.135 153.6Z"
                    fill="currentColor"
                  />
                  <path
                    d="M154.296 204.8H205.655L199.235 230.4L179.975 307.2H128.616L154.296 204.8Z"
                    fill="currentColor"
                  />
                  <path
                    d="M128.616 307.2H179.975L154.296 409.6H102.937L128.616 307.2Z"
                    fill="currentColor"
                  />
                  <path
                    d="M102.937 409.6H154.296L128.616 512H77.2572L102.937 409.6Z"
                    fill="currentColor"
                  />
                  <path
                    d="M269.853 204.8H321.212L295.533 307.2H244.174L269.853 204.8Z"
                    fill="currentColor"
                  />
                  <path
                    d="M295.533 102.4H346.892L321.212 204.8H269.853L295.533 102.4Z"
                    fill="currentColor"
                  />
                  <path
                    d="M321.212 0H372.571L346.892 102.4H295.533L321.212 0Z"
                    fill="currentColor"
                  />
                  <path
                    d="M244.174 307.2H295.533L282.693 358.4H231.334L244.174 307.2Z"
                    fill="currentColor"
                  />
                  <path
                    d="M199.235 230.4H263.434L250.594 281.6H147.876L199.235 230.4Z"
                    fill="currentColor"
                  />
                  <path
                    d="M115.2 104.727L128 54.303H358.4L345.6 104.727H115.2Z"
                    fill="currentColor"
                  />
                  <path
                    d="M51.2 407.273L38.4 457.697H256L268.8 407.273H51.2Z"
                    fill="currentColor"
                  />
                  <path
                    d="M345.6 230.788C448 230.788 448 104.727 345.6 104.727L358.4 54.303C512 54.303 512 281.212 358.4 281.212H300.8L313.6 230.788H345.6Z"
                    fill="currentColor"
                  />
                  <path
                    d="M326.4 407.273C428.8 407.273 428.8 281.212 326.4 281.212L339.2 230.788C492.8 230.788 492.8 457.697 339.2 457.697H281.6H230.4L243.2 407.273L294.4 407.273H326.4Z"
                    fill="currentColor"
                  />
                </svg>
              </motion.div>
            );
          })
        )}
      </div>

      <ThemeToggle />

      <div className="relative z-10 text-center p-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-mono font-light text-foreground mb-1 tracking-tight">
            hayrettin
          </h1>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-mono font-light text-accent mb-8 tracking-tight">
            başaraner
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-6"
        >
          <div className="text-accent">
            <h3 className="text-lg md:text-xl lg:text-2xl font-mono font-medium tracking-wide">
              &lt;frontend_developer /&gt;
            </h3>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-sm md:text-base opacity-80 font-sans font-light tracking-wide max-w-2xl mx-auto leading-relaxed">
            Crafting beautiful, responsive and interactive user experiences with
            modern web technologies
          </p>
          <div className="flex flex-wrap justify-center gap-2 mt-4 text-xs md:text-sm">
            <span className="px-3 py-1 bg-foreground/10 rounded-full font-mono border border-foreground/20">
              React
            </span>
            <span className="px-3 py-1 bg-foreground/10 rounded-full font-mono border border-foreground/20">
              TypeScript
            </span>
            <span className="px-3 py-1 bg-foreground/10 rounded-full font-mono border border-foreground/20">
              Next.js
            </span>
            <span className="px-3 py-1 bg-foreground/10 rounded-full font-mono border border-foreground/20">
              Tailwind
            </span>
          </div>
        </motion.div>

        <SocialLinks />
      </div>
    </main>
  );
}
