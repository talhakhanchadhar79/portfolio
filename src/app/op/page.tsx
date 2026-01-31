"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Portfolio Website 1",
    description: "Next.js portfolio website deployed on Vercel.",
    link: "https://talhakhan5-9328.vercel.app/",
  },
  {
    title: "Portfolio Website 2",
    description: "Another modern portfolio design.",
    link: "https://talhakhan3.vercel.app/",
  },
  {
    title: "TalhaCLU Project",
    description: "Custom project built with Next.js & Tailwind.",
    link: "https://talhaclu.vercel.app/",
  },
  {
    title: "Portfolio Website 3",
    description: "Clean and simple portfolio project.",
    link: "https://talhakhan2.vercel.app/",
  },
];

export default function Projects() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-950 text-white px-6 py-20">
      <h1 className="text-4xl font-extrabold text-center mb-14">
        My Projects
      </h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:scale-105 transition"
          >
            <h2 className="text-2xl font-semibold mb-3">
              {project.title}
            </h2>

            <p className="text-gray-400 mb-6">
              {project.description}
            </p>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-semibold"
            >
              View Project <ExternalLink size={18} />
            </a>
          </motion.div>
        ))}
      </div>
    </main>
  );
}
<div>
    i  make more webiste also i make roblox game wesite games 
    
</div>