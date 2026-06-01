"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const highlights = [
  { label: "Years Experience", value: "6+" },
  { label: "Projects Shipped", value: "50+" },
  { label: "Technologies", value: "20+" },
  { label: "Open Source", value: "12" },
];

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm text-purple-400 font-mono tracking-widest mb-4">
            ABOUT ME
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Building the{" "}
            <span className="gradient-text">future</span>,{" "}
            one line at a time
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto leading-relaxed text-lg">
            I&apos;m a full-stack developer passionate about creating exceptional
            digital experiences. With a strong foundation in both frontend and
            backend technologies, I bring ideas to life through clean code and
            thoughtful design.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {highlights.map((h, i) => (
            <motion.div
              key={h.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass p-6 text-center"
            >
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                {h.value}
              </div>
              <div className="text-sm text-zinc-500">{h.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
