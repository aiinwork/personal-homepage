"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    title: "Aether UI",
    description:
      "A modern component library built on Radix primitives with stunning animations and full accessibility support.",
    tags: ["React", "TypeScript", "Tailwind", "Radix"],
    color: "from-purple-500/20 to-purple-600/5",
    border: "purple",
  },
  {
    title: "Flux Dashboard",
    description:
      "Real-time analytics dashboard with beautiful charts, team collaboration features, and dark mode.",
    tags: ["Next.js", "D3.js", "PostgreSQL", "WebSocket"],
    color: "from-cyan-500/20 to-cyan-600/5",
    border: "cyan",
  },
  {
    title: "Prism API",
    description:
      "High-performance REST API gateway with intelligent caching, rate limiting, and auto-generated docs.",
    tags: ["Node.js", "Redis", "Docker", "OpenAPI"],
    color: "from-emerald-500/20 to-emerald-600/5",
    border: "emerald",
  },
  {
    title: "Verse Social",
    description:
      "A minimalist social platform focused on poetry and short-form creative writing with rich text editing.",
    tags: ["Next.js", "tRPC", "Prisma", "Cloudflare"],
    color: "from-amber-500/20 to-amber-600/5",
    border: "amber",
  },
];

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 md:py-32 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm text-purple-400 font-mono tracking-widest mb-4">
            PROJECTS
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Selected{" "}
            <span className="gradient-text">work</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group glass p-6 md:p-8 cursor-pointer relative overflow-hidden"
            >
              {/* Hover gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-3 h-3 rounded-full bg-${project.border}-500`}
                    style={{
                      backgroundColor:
                        project.border === "purple"
                          ? "#8b5cf6"
                          : project.border === "cyan"
                          ? "#06b6d4"
                          : project.border === "emerald"
                          ? "#10b981"
                          : "#f59e0b",
                    }}
                  />
                  <h3 className="text-xl font-semibold text-zinc-100">
                    {project.title}
                  </h3>
                </div>

                <p className="text-zinc-400 leading-relaxed mb-5 text-sm md:text-base">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs bg-white/5 border border-white/[0.06] text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom border glow on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
